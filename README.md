# Agua Loja — distribución de agua por cisternas
Prototipo académico. Node.js 22 recomendado. React, Express y Leaflet/OpenStreetMap.

## Instalación
```bash
git clone https://github.com/Jullxn28/CICLO3_Proyecto_EstructuraDatos_Grupo6.git
cd CICLO3_Proyecto_EstructuraDatos_Grupo6
npm install
npm test
```
Después de incorporar esta versión al repositorio, los comandos anteriores descargan el código actualizado. Si usa el ZIP, basta descomprimir y entrar en su carpeta.
```bash
read -s -p 'Contraseña administrador (8 caracteres mínimo): ' ADMIN_PASSWORD; echo
export ADMIN_PASSWORD
npm run web
```
Abrir http://localhost:3000. Correo inicial admin@agua.local; la contraseña es la elegida. El registro público crea clientes. `npm run web` compila React y arranca Express; `npm run build` y `npm run server` permiten hacerlo por separado. `npm start` inicia una simulación independiente en terminal. No ejecutar dos servidores sobre el mismo directorio de datos.

## Datos y límites
Oferta: suma de capacidades desde S; demanda: litros diarios solicitados; arista: límite de litros/día; capacidad diaria de cisterna: capacidad por viaje × viajes máximos. El escenario local tiene oferta 30000, demanda 31000, flujo 29500 y déficit 1500 L/día. Las bases de cisternas son etiquetas operativas, no restricciones de carga por fuente. Los ocho barrios tienen conexiones; el caso aislado se prueba con una copia. Las coordenadas son demostrativas, no rutas ni GPS. La persistencia web se guarda en datos/local; no hay reinicio automático de jornada. JSONL es un ejemplo derivado del escenario, no una segunda fuente de verdad. Los resultados se recalculan al consultar. El modelo usa una solicitud agregada por barrio. No publicar este prototipo local sin endurecer autenticación y HTTPS.

## Documentación
- docs/contrato-api.md: endpoints.
- docs/ux-mvp.md: pantallas y demostración.
- docs/resultados-pruebas.md: ejecución real y benchmark.
- docs/estado-issues.md: pendientes y responsables por rol.

Fuentes técnicas: https://leafletjs.com/ ; https://www.openstreetmap.org/copyright ; https://expressjs.com/ ; https://react.dev/ ; https://nodejs.org/ .

Para actualizar una instalación anterior, respalda y renombra datos/local/base.json si existe: contiene el escenario persistido anterior. Conserva usuarios.local.json. No mezcles historiales de escenarios diferentes.

## Pedidos operativos
En la pestaña Pedidos el cliente registra litros, dirección y confirma el punto en el mapa. OSRM público calcula una ruta estimada desde la fuente demostrativa más cercana en línea recta; requiere internet y envía coordenadas al proveedor. No se geocodifica automáticamente el texto ni se garantiza acceso de vehículos pesados. El administrador puede asignar, confirmar y deshacer la última asignación pendiente, además de gestionar la flota en el escenario base. Los pedidos se guardan en datos/local/pedidos-operativos.json. Dos colas FIFO (hasta 1000 L y mayores) alternan hasta tres turnos prioritarios y uno normal; la pila conserva LIFO para deshacer. La reserva resta pedidos pendientes, en ruta y entregados en la jornada de Loja; las cancelaciones pendientes liberan reserva. Los pedidos operativos son independientes del modelo de simulación por barrios; no sumar sus métricas. Cada pedido requiere una cisterna capaz de transportar todos sus litros en un viaje; no hay fraccionamiento. No usar el servidor público OSRM para producción sin revisar condiciones y privacidad.

## Actualización operativa
La navegación web ya no ofrece selección de escenarios. Cliente: nueva solicitud, mis pedidos e historial. Administrador: dashboard, pedidos (pendientes y aceptados), cisternas, simulación de rutas e historial de entregas. Consulte `docs/actividades-operativas.md` para las actividades A01–A20 y las reglas vigentes; estas reemplazan las descripciones anteriores que contradigan el nuevo flujo.

- docs/indice-actividades.md: índice de archivos por A01–A20.
