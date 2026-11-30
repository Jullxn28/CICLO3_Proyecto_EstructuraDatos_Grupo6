# Actividades y responsabilidades

- A05/A10/A20: App.jsx, navegación y pantallas por rol; SolicitudCliente.jsx, ListaPedidos.jsx, FlotaOperativa.jsx, Indicadores.jsx.
- A07/A12: src/servicios/pedidos.js y aceptacion.js, asignación por dos colas FIFO y reversión LIFO. La aceptación se ejecuta al registrar, cancelar, confirmar o pulsar Procesar cola. Revertir no dispara aceptación inmediata.
- A08: indicadores.js, oferta, demanda vigente, litros entregados y déficit estimado por capacidad agregada. No es una predicción de tiempos de viaje.
- A09/A14: server/pedidos.js y flota.js, permisos, validación y persistencia.
- A15: MapaPedido.jsx, ubicación y ruta OSRM desde la cisterna asignada o fuente cercana si aún no hay asignación.
- A17: test/pedidos.test.js, pruebas de operaciones y métricas.
- A01–A04, A06, A11, A13, A16, A18, A19: se conservan módulos y documentación anteriores. La simulación de red original permanece en el núcleo y API, no en la navegación web.

La prioridad es FIFO dentro de cada categoría (hasta 1000 L y superior), con máximo tres turnos prioritarios cuando hay normales esperando. No se garantiza FIFO global. El cliente puede cancelar hasta la confirmación de entrega; la reversión administrativa no cancela el pedido. La demanda incluye pendientes y asignados de jornadas anteriores y entregados hoy; excluye cancelados. La reserva descuenta asignados y entregados hoy. El déficit es una aproximación por oferta y capacidad diaria nominal, no una optimización de rutas. Las ubicaciones iniciales son demostrativas. OSRM recibe coordenadas de destino y origen. No hay GPS en tiempo real.

## Actualización administrativa
- A10/A12/A20: PanelPedidosAdmin reúne pendientes y aceptados activos en Pedidos; el historial permanece independiente. El cliente conserva sus pantallas.
- A15: rutaVial y TiempoPedido comparten la consulta OSRM; duración estimada de conducción, no tiempo total de entrega. Se muestra indisponibilidad si falla el servicio.
- A07/A14: barrio libre en el alta de cisternas; se conserva compatibilidad con el campo base de registros anteriores.
