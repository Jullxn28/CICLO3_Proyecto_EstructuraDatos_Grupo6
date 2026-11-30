/** Actividades A09, A14, A19.
 * Configura Express, autenticación, rutas académicas y operativas, y manejo de errores.
 */
const fs = require('node:fs');
const express = require('express'), path = require('node:path');
const Servicio = require('../src/servicios/servicioDistribucion');
// Fábrica aislada para pruebas HTTP y ejecución local. Cada escenario tiene su propio historial.
function crearApp({ dir = path.join(__dirname, '../datos'), password = process.env.ADMIN_PASSWORD, email = process.env.ADMIN_EMAIL || 'admin@agua.local' } = {}) {
    const app = express();
    const { archivo, servicio, persistir } = require('./escenarios').repositorioEscenarios(dir);
    app.use(express.json({ limit: '32kb' }));
    app.use('/api', (req, res, next) => {
        res.set('Cache-Control', 'no-store');
        if (!['GET', 'HEAD'].includes(req.method) && req.headers.origin && req.headers.origin !== `http://${req.headers.host}`)
            return res.status(403).json({ error: 'Origen no permitido' });
        next();
    });
    require('./autenticacion').configurarAutenticacion(app, dir, email, password);
    app.use('/api', (req, res, next) => { req.escenarioId = req.query.escenario || 'base'; req.servicio = servicio(req.escenarioId); next(); });
    const admin = (req, res, next) => req.user.role === 'admin' ? next() : res.status(403).json({ error: 'Solo administrador' });
    require('./pedidos')(app,dir,servicio,persistir,admin);
    app.get('/api/state', (req, res) => res.json({ ...req.servicio.estado(), ...(req.user.role==='admin'?{}:{historial:[],cola:[],solicitudes:[]}), role: req.user.role }));
    app.get('/api/escenario', (req, res) => res.json(req.servicio.escenario));
    app.get('/api/barrios', (req, res) => res.json(req.servicio.analizarRed().flujosPorBarrio));
    app.get('/api/historial', admin, (req, res) => res.json(req.servicio.historial.aArreglo()));
    app.get('/api/solicitudes', admin, (req, res) => res.json(req.servicio.estado().cola));
    app.post('/api/calcular', (req, res) => res.json(req.servicio.analizarRed()));
    app.post('/api/simular', admin, (req, res) => res.json(req.servicio.simular(req.body)));
    function mutar(fn) { return (req, res) => { const result = fn(req.servicio, req); persistir(req.escenarioId, req.servicio); res.json({ result: result ?? null, estado: req.servicio.estado() }); }; }
    app.post('/api/planificar', admin, mutar(s => s.planificar()));
    app.post('/api/confirmar', admin, mutar((s, r) => s.confirmarEntrega(r.body.id)));
    app.post('/api/cancelar', admin, mutar(s => s.cancelarUltimaAsignacion()));
    app.patch('/api/demanda/:id', admin, mutar((s, r) => s.actualizarDemanda(r.params.id, r.body.demandaLitrosDia)));
    app.post('/api/escenarios', admin, (req, res) => {
        const id = req.body.id;
        if (id === 'base' || fs.existsSync(archivo(id)))
            throw Error('Escenario existente');
        const s = new Servicio({ ...req.servicio.escenario, id });
        persistir(id, s);
        res.status(201).json({ id });
    });
    app.use('/api', (req, res) => res.status(404).json({ error: 'No encontrado' }));
    app.use(express.static(path.join(__dirname, '../web/dist')));
    app.use((err, req, res, next) => res.status(err.status || 400).json({ error: err.message }));
    return app;
}
if (require.main === module)
    crearApp().listen(process.env.PORT || 3000, '127.0.0.1', () => console.log('http://localhost:' + (process.env.PORT || 3000)));
module.exports = { crearApp };
