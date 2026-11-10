# Distribución de agua por cisternas en Loja

Requiere Node.js 18+. Ejecutar `npm start`; pruebas con `npm test`.

Usa ListaSimple para solicitudes, Cola FIFO para planificación, ListaDoble para historial, Pila LIFO para revertir la última asignación y GrafoCapacidades para flujo máximo (Edmonds-Karp).

**Limitaciones:** la red modela capacidades diarias de abastecimiento, no distancias ni tiempos de ruta. La asignación se simula con cisternas disponibles y viajes máximos. El estado de entregas se mantiene en memoria. Las solicitudes B3 sin conexión no pueden abastecerse hasta añadir B3 al escenario y sus conexiones. No se garantiza optimización de rutas ni cumplimiento de toda la demanda.
