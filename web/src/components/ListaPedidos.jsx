/** Actividades A10, A12, A15.
 * Presenta pedidos activos e historial del cliente y permite cancelar los propios.
 */
import React,{useState} from 'react';
import MapaPedido from './MapaPedido';
// A12, A15: consulta de pedidos y rutas, sin permisos de cancelación administrativos.
export default function ListaPedidos({datos,operar,busy,modo}) {
    const [seleccion,setSeleccion]=useState(null);
    const admin=datos.role==='admin';
    const pedidos=datos.pedidos.filter(p=>modo==='Solicitudes'?p.estado==='Pendiente':modo==='Historial'?['Entregada','Cancelada'].includes(p.estado):modo==='Simulación'?['En ruta','Entregada'].includes(p.estado):admin?['En ruta','Entregada'].includes(p.estado):['Pendiente','En ruta'].includes(p.estado));
    const elegido=pedidos.find(p=>p.id===seleccion);
    return <section><h2>{modo}</h2>{modo==='Solicitudes'&&<button disabled={busy} onClick={()=>operar('pedidos/asignar')}>Procesar cola</button>}{admin&&modo==='Pedidos'&&<button disabled={busy} onClick={()=>operar('pedidos/deshacer')}>Revertir última asignación (LIFO)</button>}
    {!pedidos.length&&<p>No hay pedidos en esta sección.</p>}
    {pedidos.map(p=><article key={p.id}><h3>{p.nombres||p.email} — {p.litros} L</h3><p>{p.direccion} · {p.estado}</p><p>{new Date(p.fecha).toLocaleString('es-EC')} · {p.placa||'Sin cisterna'}</p><small>ID: {p.id} · {p.email} · {p.coords?.join(', ')}</small><p><button onClick={()=>setSeleccion(p.id)}>Ver ruta</button>{!admin&&['Pendiente','En ruta'].includes(p.estado)&&<button disabled={busy} onClick={()=>operar('pedidos/'+p.id+'/cancelar')}>Cancelar pedido</button>}{admin&&modo==='Pedidos'&&p.estado==='En ruta'&&<button disabled={busy} onClick={()=>operar('pedidos/'+p.id+'/confirmar')}>Confirmar entrega</button>}</p></article>)}
    {elegido&&<MapaPedido fuentes={datos.fuentes} coords={elegido.coords} origen={elegido.origen}/>}</section>;
}
