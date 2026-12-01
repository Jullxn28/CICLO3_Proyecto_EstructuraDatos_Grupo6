/** Actividades A10, A12.
 * Filtra y ordena pedidos para la interfaz sin alterar el orden de aceptación.
 */
/** A10, A12: clasifica registros para la vista administrativa sin modificar
 * el arreglo original. El orden visual no determina la prioridad de asignación.
 */
export function agruparPedidos(pedidos, modo) {
    const pendientes = () => pedidos.filter(p => p.estado === 'Pendiente')
        .sort((a, b) => a.fecha.localeCompare(b.fecha));
    const aceptados = () => pedidos.filter(p => p.estado === 'En ruta')
        .sort((a, b) => a.secuencia - b.secuencia);
    const entregados = () => pedidos.filter(p => p.estado === 'Entregada')
        .sort((a, b) => (b.entregadoEn || b.fechaEntrega || '').localeCompare(a.entregadoEn || a.fechaEntrega || ''));
    if (modo === 'Historial de entregas') return [{ titulo: 'Entregados', pedidos: entregados() }];
    if (modo === 'Simulación') return [{ titulo: 'Rutas de pedidos aceptados', pedidos: aceptados() }];
    return [
        { titulo: 'Pendientes de aceptación', pedidos: pendientes() },
        { titulo: 'Aceptados · En ruta', pedidos: aceptados() }
    ];
}
