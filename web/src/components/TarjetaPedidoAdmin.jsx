/** Actividades A10, A12, A15.
 * Presenta detalles y acciones permitidas según el estado del pedido.
 */
import React from 'react';
import TiempoPedido from './TiempoPedido';

/** A10, A12, A15: presenta los datos originales del cliente y, únicamente
 * cuando existe una asignación, la cisterna, el tiempo vial y el acceso al mapa.
 * Confirmar entrega delega al servidor; nunca cambia el estado localmente.
 */
export default function TarjetaPedidoAdmin({ pedido: p, operar, busy, modo, verRuta }) {
    const asignado = p.estado !== 'Pendiente';
    return <article>
        <h3>{p.nombres || p.email} — {p.litros} L</h3>
        <p>Orden: {p.id}</p><p>{p.email} · {p.direccion}</p>
        <p>Solicitud: {new Date(p.fecha).toLocaleString('es-EC')} · {p.estado}</p>
        <p>Ubicación: {p.coords?.join(', ')}</p>
        {asignado && <>
            <p>Cisterna: {p.placa} · Orden de aceptación: {p.secuencia}</p>
            <p>Tiempo de conducción: <TiempoPedido pedido={p}/></p>
            <button onClick={() => verRuta(p.id)}>Ver ruta</button>
        </>}
        {p.estado === 'Entregada' && <p>Entrega: {p.entregadoEn ? new Date(p.entregadoEn).toLocaleString('es-EC') : p.fechaEntrega}</p>}
        {modo === 'Pedidos' && p.estado === 'En ruta' && <button disabled={busy}
            onClick={() => operar('pedidos/' + p.id + '/confirmar')}>Confirmar entrega</button>}
    </article>;
}
