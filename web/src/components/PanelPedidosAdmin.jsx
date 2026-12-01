/** Actividades A10, A12, A20.
 * Vista administrativa unificada de pedidos con simulación e historial separados.
 */
import React, { useState } from 'react';
import MapaPedido from './MapaPedido';
import TarjetaPedidoAdmin from './TarjetaPedidoAdmin';
import { agruparPedidos } from './agruparPedidos.mjs';

/** A10, A12, A20: reúne pendientes y aceptados en Pedidos.
 * La presentación no modifica la cola FIFO ni la pila LIFO del servidor.
 * Simulación e historial conservan sus filtros independientes.
 */
export default function PanelPedidosAdmin({ datos, operar, busy, modo }) {
    const [seleccion, setSeleccion] = useState(null);
    const grupos = agruparPedidos(datos.pedidos, modo);
    const elegido = grupos.flatMap(g => g.pedidos).find(p => p.id === seleccion);
    return <section>
        <h2>{modo}</h2>
        {modo === 'Pedidos' && <>
            <button disabled={busy} onClick={() => operar('pedidos/asignar')}>Procesar cola</button>
            <button disabled={busy} onClick={() => operar('pedidos/deshacer')}>Revertir última asignación (LIFO)</button>
        </>}
        {grupos.map(grupo => <section key={grupo.titulo}>
            <h3>{grupo.titulo}</h3>
            {!grupo.pedidos.length && <p>No hay registros en esta sección.</p>}
            {grupo.pedidos.map(pedido => <TarjetaPedidoAdmin key={pedido.id}
                {...{ pedido, operar, busy, modo }} verRuta={setSeleccion}/>)}
        </section>)}
        {elegido && <MapaPedido fuentes={datos.fuentes} coords={elegido.coords} origen={elegido.origen}/>}
    </section>;
}
