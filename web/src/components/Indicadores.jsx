/** Actividades A08, A10.
 * Presenta los cuatro indicadores operativos calculados por el backend.
 */
import React from 'react';
// A08, A10: cuatro indicadores de operación, no de la red simulada.
export default function Indicadores({datos}) {
    const i=datos.indicadores;
    return <section><h2>Dashboard</h2><div className="cards">{[['Oferta',i.oferta],['Demanda',i.demanda],['Flujo entregado',i.flujo],['Déficit estimado',i.deficit]].map(([n,v])=><article key={n}><h3>{n}</h3><strong>{v.toLocaleString('es-EC')} L</strong>{n==='Oferta'&&<p>Disponible: {i.restante} L</p>}</article>)}</div></section>;
}
