/** Actividades A15.
 * Centraliza la consulta de rutas viales y el formato de duración.
 */
// A15: consulta un recorrido vial y comparte el resultado entre tabla y mapa.
const cache = new Map();
export async function consultarRuta(origen, destino) {
    if (!origen || !destino) throw Error('Ubicación no disponible');
    const puntos = [origen, destino].map(c => [c[1], c[0]].join(',')).join(';');
    if (!cache.has(puntos)) {
        const consulta = fetch('https://router.project-osrm.org/route/v1/driving/' + puntos + '?overview=full&geometries=geojson&steps=true')
            .then(async respuesta => {
                if (!respuesta.ok) throw Error('Servicio de rutas no disponible');
                const datos = await respuesta.json();
                if (datos.code !== 'Ok' || !datos.routes?.length) throw Error('Ruta no disponible');
                return datos.routes[0];
            }).catch(error => { cache.delete(puntos); throw error; });
        cache.set(puntos, consulta);
    }
    return cache.get(puntos);
}
export function tiempoRuta(ruta) {
    return `${Math.max(1, Math.ceil(ruta.duration / 60))} min aprox.`;
}
