/** Actividades A10, A12, A20.
 * Comprueba filtros y orden de la vista unificada sin navegador.
 */
// A10, A12, A20: comprueba los filtros y el orden visual sin depender de React.
const test = require('node:test');
const assert = require('node:assert/strict');
test('Pedidos unificados, simulación e historial independientes', async () => {
    const { agruparPedidos } = await import('../web/src/components/agruparPedidos.mjs');
    const datos = [
        {id: 1, estado: 'Pendiente', fecha: '2026-11-28T10:00:00Z'},
        {id: 2, estado: 'En ruta', secuencia: 2},
        {id: 3, estado: 'Entregada', entregadoEn: '2026-11-28T12:00:00Z'},
        {id: 4, estado: 'Cancelada'},
        {id: 5, estado: 'Pendiente', fecha: '2026-11-28T09:00:00Z'},
        {id: 6, estado: 'En ruta', secuencia: 1}
    ];
    const copia = structuredClone(datos);
    const ids = modo => agruparPedidos(datos, modo).map(g => g.pedidos.map(p => p.id));
    assert.deepEqual(ids('Pedidos'), [[5,1],[6,2]]);
    assert.deepEqual(ids('Simulación'), [[6,2]]);
    assert.deepEqual(ids('Historial de entregas'), [[3]]);
    assert.deepEqual(datos, copia);
});
