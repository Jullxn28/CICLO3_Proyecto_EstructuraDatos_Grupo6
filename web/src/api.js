/** Actividades A09, A10.
 * Centraliza peticiones HTTP y comunicación de errores al frontend.
 */
// Centraliza las peticiones HTTP y propaga los errores del servidor.
export async function api(route, method = 'GET', body) {
    const r = await fetch('/api/' + route, { method, headers: { 'Content-Type': 'application/json' }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    const j = await r.json();
    if (!r.ok)
        throw Error(j.error);
    return j;
}
