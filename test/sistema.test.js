
/** Actividades A03, A06, A07, A08, A11, A13, A17.
 * Comprueba flujo, simulación, persistencia y ciclo de asignación.
 */
const test = require('node:test');
const a = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const S = require('../src/servicios/servicioDistribucion');
const { analizar } = require('../src/algoritmos/resultados');
const { guardar, cargar } = require('../src/persistencia/almacenamiento');
const base = require('../datos/escenario.json');

test('flujo, conservación, saturación y cobertura local', () => {
    const r = analizar(base);
    a.equal(r.flujoMaximoLitrosDia, 29500);
    a.equal(r.deficit, 1500);
    a.equal(r.flujosPorBarrio.reduce((s, b) => s + b.asignado, 0), 29500);
    a.equal(r.flujosPorBarrio.length, 8);

    const aislado = structuredClone(base);
    aislado.conexiones = aislado.conexiones.filter(x => x.destino !== 'B3');
    a.equal(analizar(aislado).flujosPorBarrio[2].estado, 'Desconectado');

    for (const n of [...base.fuentes, ...base.barrios]) {
        const sum = k => r.flujosPorConexion
            .filter(e => e[k] === n.id)
            .reduce((s, e) => s + e.flujoLitrosDia, 0);
        a.equal(sum('origen'), sum('destino'));
    }

    a.ok(r.saturadas.length);
});

test('simulación aislada y capacidad inválida', () => {
    const s = new S(base);
    const old = JSON.stringify(s.escenario);

    a.equal(s.simular({ fuente: 'F1' }).despues.flujoMaximoLitrosDia, 13500);
    a.equal(JSON.stringify(s.escenario), old);

    const bad = structuredClone(base);
    bad.conexiones[0].capacidadLitrosDia = -1;
    a.throws(() => new S(bad));
});

test('ciclo FIFO, LIFO, confirmación, límites y repetición', () => {
    const s = new S(base);

    a.equal(s.planificar().length, 4);
    a.equal(s.planificar().length, 0);

    s.confirmarEntrega(1);
    a.throws(() => s.confirmarEntrega(1));

    a.equal(s.cancelarUltimaAsignacion().id, 4);
    s.cancelarUltimaAsignacion();
    s.cancelarUltimaAsignacion();
    a.throws(() => s.cancelarUltimaAsignacion());

    for (let i = 0; i < 5; i++) {
        for (const e of s.planificar()) {
            s.confirmarEntrega(e.id);
        }
    }

    for (const c of s.flota()) {
        a.ok(c.viajesRealizados <= c.viajesMaximosDia);
    }

    a.ok(s.estado().solicitudes.every(b => b.pendienteLitros >= 0));
});

test('persistencia y reinicio', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agua-'));

    try {
        const f = path.join(dir, 's.json');
        a.throws(() => cargar(f));
        fs.writeFileSync(f, '{');
        a.throws(() => cargar(f));

        const s = new S(base);
        s.actualizarDemanda('B3', 2000);
        s.planificar();

        guardar(f, {
            escenario: s.escenario,
            historial: s.historial.aArreglo()
        });

        const d = cargar(f);
        const r = new S(d.escenario, d.historial);
        a.deepEqual(r.estado(), s.estado());
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('A07: cisternas ocupadas no se asignan nuevamente', () => {
    const s = new S(base);
    const asignadas = s.planificar();

    a.equal(asignadas.length, 4);
    a.equal(s.flota().filter(c => c.estado === 'En ruta').length, 4);
    a.equal(s.planificar().length, 0);
});

test('A07: capacidad por viaje y capacidad diaria', () => {
    const s = new S(base);
    const asignadas = s.planificar();

    for (const e of asignadas) {
        const cisterna = s.escenario.cisternas.find(c => c.placa === e.placa);
        a.ok(e.litros <= cisterna.capacidadLitros);
    }

    for (const c of s.flota()) {
        a.equal(c.capacidadDiaria, c.capacidadLitros * c.viajesMaximosDia);
        a.ok(c.litrosDelDia <= c.capacidadDiaria);
        a.ok(c.viajesRealizados <= c.viajesMaximosDia);
    }
});

test('A07: cancelar asignación libera reserva', () => {
    const s = new S(base);
    const asignadas = s.planificar();

    a.ok(asignadas.length > 0);

    const entrega = asignadas[asignadas.length - 1];
    const antes = s.solicitudes.buscarPorId(entrega.barrioId).pendienteLitros;

    s.cancelarUltimaAsignacion();

    const despues = s.solicitudes.buscarPorId(entrega.barrioId).pendienteLitros;
    a.ok(despues >= antes);

    a.equal(
        s.historial.aArreglo().find(e => e.id === entrega.id).estado,
        'Cancelada'
    );
});

test('A07: cisternas en mantenimiento no están disponibles', () => {
    const escenario = structuredClone(base);
    escenario.cisternas[0].mantenimiento = true;

    const s = new S(escenario);
    const cisterna = s.flota().find(
        c => c.placa === escenario.cisternas[0].placa
    );

    a.equal(cisterna.estado, 'Mantenimiento');
    a.equal(cisterna.disponible, false);
});

test('A17: no asigna entregas cuando todas las cisternas están indisponibles', () => {
    const escenario = structuredClone(base);

    for (const cisterna of escenario.cisternas) {
        cisterna.mantenimiento = true;
    }

    const s = new S(escenario);

    a.deepEqual(s.planificar(), []);
    a.equal(s.historial.aArreglo().length, 0);
    a.ok(s.estado().solicitudes.every(
        solicitud => solicitud.pendienteLitros >= 0
    ));
});

