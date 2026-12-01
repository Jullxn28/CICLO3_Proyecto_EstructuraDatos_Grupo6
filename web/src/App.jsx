/** Actividades A05, A10, A20.
 * Coordina navegación por rol y actualización de datos; Pedidos reúne pendientes y aceptados.
 */
import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {api} from './api';
import Acceso from './components/Acceso';
import SolicitudCliente from './components/SolicitudCliente';
import PanelPedidosAdmin from './components/PanelPedidosAdmin';
import ListaPedidos from './components/ListaPedidos';
import FlotaOperativa from './components/FlotaOperativa';
import Indicadores from './components/Indicadores';
import './style.css';
// A05, A10, A20: navegación por rol; el escenario base es interno.
function App(){
    const [datos,setDatos]=useState(null),[page,setPage]=useState(''),[busy,setBusy]=useState(false),[msg,setMsg]=useState('');
    async function refresh(){const d=await api('pedidos');setDatos(d);setPage(p=>p||(d.role==='admin'?'Dashboard':'Nueva solicitud'));}
    useEffect(()=>{refresh().catch(()=>{});},[]);
    async function run(fn){setBusy(true);setMsg('');try{await fn();return true;}catch(e){setMsg(e.message);return false;}finally{setBusy(false);}}
    const operar=(ruta,metodo='POST',body={})=>run(async()=>{await api(ruta,metodo,body);await refresh();setMsg('Operación completada');});
    if(!datos)return <Acceso {...{busy,msg,run,refresh,setMsg}}/>;
    const admin=datos.role==='admin', paginas=admin?['Dashboard','Pedidos','Cisternas','Simulación','Historial de entregas']:['Nueva solicitud','Mis pedidos','Historial'];
    return <><header><h1>Agua Loja</h1><span>{datos.role}</span><button onClick={()=>run(async()=>{await api('logout','POST',{});setDatos(null);setPage('');})}>Salir</button></header><main><nav>{paginas.map(p=><button key={p} onClick={()=>setPage(p)}>{p}</button>)}</nav><button disabled={busy} onClick={()=>run(refresh)}>Actualizar</button><p role="status">{busy?'Cargando…':msg}</p>{page==='Dashboard'?<Indicadores datos={datos}/>:page==='Nueva solicitud'?<SolicitudCliente {...{datos,operar,busy}}/>:page==='Cisternas'?<FlotaOperativa {...{datos,operar,busy}}/>:admin?<PanelPedidosAdmin key={page} {...{datos,operar,busy}} modo={page}/>:<ListaPedidos key={page} {...{datos,operar,busy}} modo={page}/>}</main></>;
}
createRoot(document.getElementById('root')).render(<App/>);
