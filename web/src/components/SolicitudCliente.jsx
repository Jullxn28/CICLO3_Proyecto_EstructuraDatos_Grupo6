/** Actividades A10, A15.
 * Captura nombres, dirección, litros y coordenadas para crear una solicitud.
 */
import React,{useState} from 'react';
import MapaPedido from './MapaPedido';
// A10, A15: formulario de solicitud y confirmación geográfica.
export default function SolicitudCliente({datos,operar,busy}) {
    const [coords,setCoords]=useState(null);
    return <section><h2>Nueva solicitud</h2><form onSubmit={e=>{e.preventDefault();const f=e.currentTarget,b=Object.fromEntries(new FormData(f));operar('pedidos','POST',{...b,litros:Number(b.litros),coords}).then(ok=>{if(ok){f.reset();setCoords(null);}});}}>
    <label>Nombres completos<input name="nombres" required maxLength="120"/></label><label>Dirección<input name="direccion" required maxLength="250"/></label><label>Litros<input name="litros" type="number" min="1" step="1" required/></label><button disabled={busy||!coords}>Enviar solicitud</button></form><MapaPedido fuentes={datos.fuentes} coords={coords} onSelect={setCoords}/></section>;
}
