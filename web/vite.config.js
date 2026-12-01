/** Actividades A10, A19.
 * Configura el entorno de desarrollo y compilación de la interfaz.
 */
import { defineConfig } from 'vite';
export default defineConfig({ server: { proxy: { '/api': 'http://127.0.0.1:3000' } } });
