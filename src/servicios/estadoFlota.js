
/** Actividades A07.
 * Deriva la disponibilidad, reservas y viajes desde el historial.
 */
const ListaSimple = require('../estructuras/ListaSimple');

function reconstruir() {
    this.solicitudes = new ListaSimple();
    const historial = this.historial.aArreglo();

    for (const barrio of this.escenario.barrios) {
        const reservado = historial
            .filter(e => e.barrioId === barrio.id && e.estado !== 'Cancelada')
            .reduce((total, e) => total + e.litros, 0);

        this.solicitudes.insertarFinal({
            ...barrio,
            pendienteLitros: barrio.demandaLitrosDia - reservado
        });
    }
}

function flota() {
    const historial = this.historial.aArreglo();

    return this.escenario.cisternas.map(cisterna => {
        const viajes = historial.filter(
            e => e.placa === cisterna.placa && e.estado !== 'Cancelada'
        );

        const litrosDelDia = viajes.reduce(
            (total, viaje) => total + viaje.litros, 0
        );

        const tieneEntregaActiva = viajes.some(
            viaje => viaje.estado === 'En ruta'
        );

        const mantenimiento =
            cisterna.mantenimiento === true || cisterna.disponible === false;

        const estado = mantenimiento
            ? 'Mantenimiento'
            : tieneEntregaActiva
                ? 'En ruta'
                : viajes.length >= cisterna.viajesMaximosDia ||
                  litrosDelDia >= cisterna.capacidadLitros * cisterna.viajesMaximosDia
                    ? 'Entregada'
                    : 'Disponible';

        return {
            ...cisterna,
            estado,
            viajesRealizados: viajes.length,
            litrosDelDia,
            capacidadDiaria: cisterna.capacidadLitros * cisterna.viajesMaximosDia,
            disponible: estado === 'Disponible'
        };
    });
}

module.exports = { reconstruir, flota };
