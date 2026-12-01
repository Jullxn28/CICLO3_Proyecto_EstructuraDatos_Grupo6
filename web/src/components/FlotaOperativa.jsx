/** Actividades A07, A10, A15.
 * Captura datos del vehículo y su ubicación; solicita altas y bajas al servidor.
 */
import React,{useState} from 'react';
import MapaPedido from './MapaPedido';
// A07, A10: administración de cisternas y posición elegida en el mapa.
export default function FlotaOperativa({datos,operar,busy}) {
    const [coords,setCoords]=useState(null);
    return <section><h2>Cisternas</h2><form onSubmit={e=>{e.preventDefault();const f=e.currentTarget,b=Object.fromEntries(new FormData(f));operar('flota','POST',{...b,coords,capacidadLitros:Number(b.capacidadLitros),viajesMaximosDia:Number(b.viajesMaximosDia)}).then(ok=>{if(ok){f.reset();setCoords(null);}});}}>
    <label>ID<input name="id" required/></label><label>Placa<input name="placa" required/></label><label>Barrio<input name="barrio" required maxLength="120" placeholder="Ej. Motupe"/></label><label>Dirección exacta<input name="direccion" required/></label><label>Capacidad (L)<input name="capacidadLitros" type="number" min="1" required/></label><label>Viajes diarios<input name="viajesMaximosDia" type="number" min="1" required/></label><label>Estado<select name="estado"><option>Disponible</option><option>Mantenimiento</option><option>No disponible</option></select></label><button disabled={busy||!coords}>Agregar cisterna</button></form><MapaPedido fuentes={datos.fuentes} coords={coords} onSelect={setCoords} soloUbicacion/>{datos.cisternas.map(c=><article key={c.placa}><h3>{c.id||c.placa} · {c.placa}</h3><p>{c.barrio||c.base} · {c.direccion} · {c.coords?.join(', ')}</p><p>{c.capacidadLitros} L · {c.viajesMaximosDia} viajes · {c.estado}</p><button disabled={busy||c.estado==='En ruta'} onClick={()=>operar('flota/'+encodeURIComponent(c.placa),'DELETE')}>Eliminar</button></article>)}</section>;
}
