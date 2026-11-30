/** Actividades A03, A06, A08, A11, A13, A17.
 * Comprueba flujo, simulación, persistencia y ciclo de asignación.
 */
const test = require('node:test'), a = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const S = require('../src/servicios/servicioDistribucion'), { analizar } = require('../src/algoritmos/resultados'), { guardar, cargar } = require('../src/persistencia/almacenamiento');
const base = require('../datos/escenario.json');
test('flujo, conservación, saturación y cobertura local', () => {
    const r = analizar(base);
    a.equal(r.flujoMaximoLitrosDia, 29500);
    a.equal(r.deficit, 1500);
    a.equal(r.flujosPorBarrio.reduce((s, b) => s + b.asignado, 0), 29500);
    a.equal(r.flujosPorBarrio.length, 8);
    const aislado = structuredClone(base);
    aislado.conexiones = aislado.conexiones.filter(a => a.destino !== 'B3');
    a.equal(analizar(aislado).flujosPorBarrio[2].estado, 'Desconectado');
    for (const n of [...base.fuentes, ...base.barrios]) {
        const sum = k => r.flujosPorConexion.filter(e => e[k] === n.id).reduce((s, e) => s + e.flujoLitrosDia, 0);
        a.equal(sum('origen'), sum('destino'));
    }
    a.ok(r.saturadas.length);
});
test('simulación aislada y capacidad inválida', () => { const s = new S(base), old = JSON.stringify(s.escenario); a.equal(s.simular({ fuente: 'F1' }).despues.flujoMaximoLitrosDia, 13500); a.equal(JSON.stringify(s.escenario), old); const bad = structuredClone(base); bad.conexiones[0].capacidadLitrosDia = -1; a.throws(() => new S(bad)); });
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
        for (const e of s.planificar())
            s.confirmarEntrega(e.id);
    }
    for (const c of s.flota())
        a.ok(c.viajesRealizados <= c.viajesMaximosDia);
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
        guardar(f, { escenario: s.escenario, historial: s.historial.aArreglo() });
        const d = cargar(f), r = new S(d.escenario, d.historial);
        a.deepEqual(r.estado(), s.estado());
    }
    finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});
