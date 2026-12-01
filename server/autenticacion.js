
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

function configurarAutenticacion(app, dir, emailAdmin, passwordAdmin) {
    const archivoUsuarios = path.join(dir, 'usuarios.local.json');
    const sesiones = new Map();

    function cargarUsuarios() {
        if (!fs.existsSync(archivoUsuarios)) return [];
        return JSON.parse(fs.readFileSync(archivoUsuarios, 'utf8'));
    }

    function guardarUsuarios(usuarios) {
        fs.mkdirSync(path.dirname(archivoUsuarios), { recursive: true });
        const temporal = archivoUsuarios + '.tmp';
        fs.writeFileSync(temporal, JSON.stringify(usuarios, null, 2), {
            mode: 0o600
        });
        fs.renameSync(temporal, archivoUsuarios);
    }

    function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
        const hash = crypto.scryptSync(password, salt, 64).toString('hex');
        return { salt, hash };
    }

    function verificarPassword(password, usuario) {
        const hash = crypto.scryptSync(password, usuario.salt, 64);
        return crypto.timingSafeEqual(hash, Buffer.from(usuario.hash, 'hex'));
    }

    function establecerCookie(res, token) {
        res.setHeader('Set-Cookie',
            `agua_session=${token}; HttpOnly; SameSite=Lax; Path=/api; Max-Age=28800`
        );
    }

    function obtenerToken(req) {
        const cookies = req.headers.cookie || '';
        const encontrada = cookies.split(';')
            .map(c => c.trim())
            .find(c => c.startsWith('agua_session='));
        return encontrada ? encontrada.substring('agua_session='.length) : null;
    }

    app.post('/api/register', (req, res) => {
        const { email, password } = req.body || {};

        if (typeof email !== 'string' ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            typeof password !== 'string' ||
            password.length < 8) {
            return res.status(400).json({
                error: 'Correo inválido o contraseña menor a 8 caracteres'
            });
        }

        const usuarios = cargarUsuarios();

        if (usuarios.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            return res.status(400).json({ error: 'El correo ya está registrado' });
        }

        const credenciales = hashPassword(password);

        usuarios.push({
            email,
            role: 'cliente',
            ...credenciales
        });

        guardarUsuarios(usuarios);
        res.status(201).json({ mensaje: 'Cliente registrado correctamente' });
    });

    app.post('/api/login', (req, res) => {
        const { email, password } = req.body || {};

        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({ error: 'Credenciales incompletas' });
        }

        let usuario = null;

        if (email === emailAdmin && passwordAdmin &&
            Buffer.byteLength(password) === Buffer.byteLength(passwordAdmin) &&
            crypto.timingSafeEqual(Buffer.from(password), Buffer.from(passwordAdmin))) {
            usuario = { email: emailAdmin, role: 'admin' };
        } else {
            usuario = cargarUsuarios().find(
                u => u.email.toLowerCase() === email.toLowerCase()
            );

            if (!usuario || !verificarPassword(password, usuario)) {
                return res.status(401).json({ error: 'Credenciales incorrectas' });
            }
        }

        const token = crypto.randomBytes(32).toString('hex');
        sesiones.set(token, { email: usuario.email, role: usuario.role });
        establecerCookie(res, token);

        res.json({
            mensaje: 'Sesión iniciada',
            user: { email: usuario.email, role: usuario.role }
        });
    });

    app.post('/api/logout', (req, res) => {
        const token = obtenerToken(req);
        if (token) sesiones.delete(token);

        res.setHeader('Set-Cookie',
            'agua_session=; HttpOnly; SameSite=Lax; Path=/api; Max-Age=0'
        );

        res.json({ mensaje: 'Sesión cerrada' });
    });

    app.use('/api', (req, res, next) => {
        const token = obtenerToken(req);
        req.user = token ? sesiones.get(token) : null;

        if (!req.user) {
            return res.status(401).json({ error: 'Debe iniciar sesión' });
        }

        next();
    });

    app.get('/api/me', (req, res) => {
        res.json({ user: req.user });
    });
}

module.exports = { configurarAutenticacion };
