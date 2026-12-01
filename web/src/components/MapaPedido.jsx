/** Actividades A15.
 * Gestiona el mapa Leaflet, selección de coordenadas y dibujo de rutas OSRM.
 */
import React,{useEffect,useRef,useState} from 'react';
import L from 'leaflet';
import {consultarRuta, tiempoRuta} from './rutaVial';
import 'leaflet/dist/leaflet.css';
// La distancia geográfica selecciona la fuente; OSRM calcula el recorrido por calles.
export default function MapaPedido({fuentes,coords,onSelect,origen,soloUbicacion=false}) {
    const ref=useRef(null), mapa=useRef(null), capa=useRef(null), callback=useRef(onSelect);
    callback.current=onSelect;
    const [info,setInfo]=useState('Selecciona el destino en el mapa.');
    useEffect(()=>{const m=L.map(ref.current).setView([-3.993,-79.204],13); mapa.current=m; L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(m); capa.current=L.layerGroup().addTo(m); m.on('click',e=>callback.current?.([e.latlng.lat,e.latlng.lng])); return()=>m.remove();},[]);
    useEffect(()=>{const m=mapa.current,g=capa.current; g.clearLayers(); const controller=new AbortController();
        for(const f of fuentes) if(f.coords) L.circleMarker(f.coords,{color:'blue'}).bindTooltip(f.nombre).addTo(g);
        if(!coords) {setInfo("Selecciona el destino en el mapa.");return ()=>controller.abort();}
        L.circleMarker(coords,{color:'red'}).bindTooltip('Destino confirmado').addTo(g);
        if(soloUbicacion){setInfo("Ubicación seleccionada");return ()=>controller.abort();}
        const f=origen?{nombre:"Cisterna asignada",coords:origen}:fuentes.filter(f=>f.coords).sort((a,b)=>m.distance(a.coords,coords)-m.distance(b.coords,coords))[0];
        if(!f) return ()=>controller.abort();
        if(origen) L.circleMarker(origen,{color:"green"}).bindTooltip("Cisterna asignada").addTo(g);
        setInfo('Fuente demostrativa más cercana en línea recta: '+f.nombre+'. Calculando ruta…');
        consultarRuta(f.coords, coords).then(r=>{
            if(controller.signal.aborted)return;
            const linea=L.geoJSON(r.geometry).addTo(g);
            m.fitBounds(linea.getBounds(),{padding:[20,20]});
            const calles=[...new Set(r.legs.flatMap(l=>l.steps.map(s=>s.name)).filter(Boolean))];
            setInfo(`${f.nombre} · ${(r.distance/1000).toFixed(2)} km · ${tiempoRuta(r)} · Calles: ${calles.join(', ')||'sin nombres disponibles'}`);
        }).catch(()=>{if(!controller.signal.aborted)setInfo(f.nombre+': ruta vial no disponible. Intenta nuevamente.');});
        return()=>controller.abort();
    },[fuentes,coords,origen,soloUbicacion]);
    return <><div ref={ref} className="map"/><p>{info}</p><small>Ruta estimada OSRM para automóvil; no garantiza acceso de cisternas. Coordenadas de fuentes demostrativas. Al seleccionar destino se envían coordenadas al servicio externo.</small></>;
}
