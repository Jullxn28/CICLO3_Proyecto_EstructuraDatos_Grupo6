
const test = require('node:test');
const assert = require('node:assert/strict');
const Cola = require('../src/estructuras/Cola');
const { seleccionarSiguiente } = require('../src/servicios/aceptacion');

test('FIFO dentro de cada categoría', () => {
    const prioritarios = new Cola();
    const normales = new Cola();

    prioritarios.encolar({ id: 1 });
    prioritarios.encolar({ id: 2 });
    normales.encolar({ id: 3 });

    assert.equal(seleccionarSiguiente(prioritarios, normales).pedido.id, 1);
    assert.equal(seleccionarSiguiente(prioritarios, normales).pedido.id, 2);
    assert.equal(seleccionarSiguiente(prioritarios, normales).pedido.id, 3);
});

test('máximo tres turnos prioritarios cuando esperan pedidos normales', () => {
    const prioritarios = new Cola();
    const normales = new Cola();

    for (let i = 1; i <= 4; i++) prioritarios.encolar({ id: i });
    normales.encolar({ id: 5 });

    let turnos = 0;

    for (let i = 0; i < 3; i++) {
        const resultado = seleccionarSiguiente(prioritarios, normales, turnos);
        turnos = resultado.turnosPrioritarios;
        assert.equal(resultado.categoria, 'prioritario');
    }

    const siguiente = seleccionarSiguiente(prioritarios, normales, turnos);
    assert.equal(siguiente.categoria, 'normal');
    assert.equal(siguiente.pedido.id, 5);


const ServicioPedidos = require('../src/servicios/pedidos');

test('registro de pedidos y clasificación por litros', () => {
    const servicio = new ServicioPedidos();

    const prioritario = servicio.registrar({
        propietario: 'cliente1',
        barrioId: 'B1',
        litros: 800
    });

    const normal = servicio.registrar({
        propietario: 'cliente2',
        barrioId: 'B2',
        litros: 2000
    });

    assert.equal(prioritario.categoria, 'prioritario');
    assert.equal(normal.categoria, 'normal');
    assert.equal(servicio.pedidosActivos().length, 2);
});

test('cancelación únicamente por el propietario', () => {
    const servicio = new ServicioPedidos();

    const pedido = servicio.registrar({
        propietario: 'cliente1',
        barrioId: 'B1',
        litros: 800
    });

    assert.throws(() => servicio.cancelar(pedido.id, 'cliente2'));
    assert.equal(servicio.cancelar(pedido.id, 'cliente1').estado, 'Cancelado');
    assert.equal(servicio.obtenerHistorial().length, 1);
});

test('confirmación impide cancelar el pedido', () => {
    const servicio = new ServicioPedidos();

    const pedido = servicio.registrar({
        propietario: 'cliente1',
        barrioId: 'B1',
        litros: 800
    });

    servicio.siguiente();

    assert.equal(servicio.confirmar(pedido.id).estado, 'Confirmado');
    assert.throws(() => servicio.cancelar(pedido.id, 'cliente1'));
});


});
