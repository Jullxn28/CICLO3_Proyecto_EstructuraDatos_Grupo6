const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/main');
test('flujo máximo coherente con la red', () => {
 const r = app.analizarRed();
 assert.equal(r.flujoMaximoLitrosDia, 10000);
 assert.equal(r.flujosPorBarrio.reduce((s,b) => s + b.flujoLitrosDia, 0), 10000);
});
test('planificación, confirmación y cancelación', () => {
 app.cargarSolicitudes();
 assert.equal(app.planificar(), 2);
 assert.equal(app.confirmarEntrega(1), true);
 assert.equal(app.confirmarEntrega(1), false);
 const cancelada = app.cancelarUltimaAsignacion();
 assert.equal(cancelada.id, 2);
 assert.equal(cancelada.estado, 'Cancelada');
 assert.equal(app.solicitudes.buscarPorId('B3').pendienteLitros, 3000);
});
