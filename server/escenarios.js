/** Actividades A06, A11.
 * Separa los archivos de escenarios por identificador y reconstruye su estado.
 */
const path = require('node:path'), fs = require('node:fs');
const Servicio = require('../src/servicios/servicioDistribucion');
const { cargar, guardar } = require('../src/persistencia/almacenamiento');
// Aísla los archivos de cada escenario y reconstruye su historial al cargarlo.
function repositorioEscenarios(dir) {
    const idValido = id => typeof id === 'string' && /^[a-zA-Z0-9_-]{1,50}$/.test(id);
    function archivo(id) {
        if (!idValido(id))
            throw Error('ID de escenario inválido');
        return path.join(dir, 'local', id + '.json');
    }
    function servicio(id) {
        const f = archivo(id);
        if (fs.existsSync(f)) {
            const d = cargar(f);
            return new Servicio(d.escenario, d.historial);
        }
        if (id === 'base')
            return new Servicio(cargar(path.join(dir, 'escenario.json')));
        const e = Error('Escenario inexistente');
        e.status = 404;
        throw e;
    }
    function persistir(id, s) { guardar(archivo(id), { escenario: s.escenario, historial: s.historial.aArreglo() }); }
    return { archivo, servicio, persistir };
}
module.exports = { repositorioEscenarios };
