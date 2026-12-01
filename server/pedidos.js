
/**
 * A12: Rutas para gestionar pedidos con persistencia.
 */

const fs = require('node:fs');
const path = require('node:path');
const ServicioPedidos = require('../src/servicios/pedidos');
const { guardar } = require('../src/persistencia/almacenamiento');

module.exports = function configurarPedidos(app, dir, servicio, persistir, admin) {
    const archivo = path.join(dir, 'local', 'pedidos-operativos.json');
    const pedidosPorEscenario = new Map();

    function cargarDatos() {
        if (!fs.existsSync(archivo)) return {};
        return JSON.parse(fs.readFileSync(archivo, 'utf8'));
    }

    let datos = cargarDatos();

    function guardarDatos() {
        datos = {};

        for (const [id, pedidos] of pedidosPorEscenario) {
            datos[id] = {
                pedidos: pedidos.pedidos,
                historial: pedidos.historial,
                turnosPrioritarios: pedidos.turnosPrioritarios,
                siguienteId: pedidos.siguienteId
            };
        }

        guardar(archivo, datos);
    }

    function obtenerPedidos(id) {
        if (!pedidosPorEscenario.has(id)) {
            const pedidos = new ServicioPedidos();
            const guardados = datos[id];

            if (guardados) {
                pedidos.pedidos = guardados.pedidos || [];
                pedidos.historial = guardados.historial || [];
                pedidos.turnosPrioritarios = guardados.turnosPrioritarios || 0;
                pedidos.siguienteId = guardados.siguienteId ||
                    (Math.max(0, ...pedidos.pedidos.map(p => p.id)) + 1);

                pedidos.reconstruirColas();
            }

            pedidosPorEscenario.set(id, pedidos);
        }

        return pedidosPorEscenario.get(id);
    }

    app.post('/api/pedidos', (req, res) => {
        const pedidos = obtenerPedidos(req.escenarioId);

        const pedido = pedidos.registrar({
            propietario: String(req.user.email || req.user.id || ''),
            barrioId: req.body.barrioId,
            litros: req.body.litros
        });

        guardarDatos();
        res.status(201).json({ result: pedido });
    });

    app.get('/api/pedidos', (req, res) => {
        res.json(obtenerPedidos(req.escenarioId).pedidosActivos());
    });

    app.post('/api/pedidos/:id/cancelar', (req, res) => {
        const pedidos = obtenerPedidos(req.escenarioId);

        const result = pedidos.cancelar(
            Number(req.params.id),
            String(req.user.email || req.user.id || '')
        );

        guardarDatos();
        res.json({ result });
    });

    app.post('/api/pedidos/procesar', admin, (req, res) => {
        const pedidos = obtenerPedidos(req.escenarioId);
        const result = pedidos.procesarCola();

        guardarDatos();
        res.json({ result });
    });

    app.post('/api/pedidos/:id/confirmar', admin, (req, res) => {
        const pedidos = obtenerPedidos(req.escenarioId);
        const result = pedidos.confirmar(Number(req.params.id));

        guardarDatos();
        res.json({ result });
    });

    app.get('/api/pedidos/historial', admin, (req, res) => {
        res.json(obtenerPedidos(req.escenarioId).obtenerHistorial());
    });
};
