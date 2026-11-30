/** Actividades A08.
 * Resume oferta, demanda vigente, entregas y déficit nominal de la jornada.
 */
// A08: indicadores operativos de la jornada, expresados en litros.
module.exports = function indicadores(servicio) {
    const reserva = servicio.reserva();
    const fecha = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Guayaquil',year:'numeric',month:'2-digit',day:'2-digit'});
    const hoy = fecha.format(new Date());
    const pedidos = servicio.datos.pedidos.filter(p => p.estado !== 'Cancelada' && (p.estado !== 'Entregada' || p.fechaEntrega === hoy));
    const demanda = pedidos.reduce((s,p)=>s+p.litros,0);
    const flujo = pedidos.filter(p=>p.estado==='Entregada').reduce((s,p)=>s+p.litros,0);
    const capacidad = servicio.escenario.cisternas.filter(c=>c.disponible!==false&&!c.mantenimiento).reduce((s,c)=>s+c.capacidadLitros*c.viajesMaximosDia,0);
    return {oferta:reserva.oferta, demanda, flujo, deficit:Math.max(0,demanda-Math.min(reserva.oferta,capacidad)), restante:reserva.restante};
};
