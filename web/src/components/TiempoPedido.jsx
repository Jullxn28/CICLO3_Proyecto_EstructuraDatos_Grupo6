/** Actividades A10, A15.
 * Consulta la duración vial de una asignación y muestra su disponibilidad.
 */
import React, {useEffect, useState} from 'react';
import {consultarRuta, tiempoRuta} from './rutaVial';
// A10, A15: muestra el tiempo de conducción estimado, nunca un tiempo inventado.
export default function TiempoPedido({pedido}) {
    const [texto, setTexto] = useState('Calculando…');
    useEffect(() => {
        let activo = true;
        setTexto('Calculando…');
        consultarRuta(pedido.origen, pedido.coords)
            .then(r => { if (activo) setTexto(tiempoRuta(r)); })
            .catch(() => { if (activo) setTexto('No disponible'); });
        return () => { activo = false; };
    }, [pedido.origen, pedido.coords]);
    return <span>{texto}</span>;
}
