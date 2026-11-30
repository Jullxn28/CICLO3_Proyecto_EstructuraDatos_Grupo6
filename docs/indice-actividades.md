# Índice de código por actividad

Los módulos se conservan por responsabilidad para evitar duplicaciones. Las etiquetas identifican su relación con las tareas, no certifican todos los criterios de aceptación.

## A01

- `src/dominio/normalizarEscenario.js`: Valida el contrato del escenario antes de utilizarlo en el grafo o persistirlo.

## A02

- `src/estructuras/NodoSimple.js`: Contenedor de un dato y enlace al siguiente nodo; base de la lista, cola y pila.
- `src/estructuras/NodoDoble.js`: Contenedor con enlaces anterior y siguiente para recorrer el historial en ambos sentidos.
- `src/estructuras/ListaSimple.js`: Lista enlazada de solicitudes del modelo académico; mantiene cabeza, cola y longitud.
- `src/estructuras/ListaDoble.js`: Historial académico con cursor y enlaces bidireccionales.
- `src/estructuras/Cola.js`: Cola FIFO enlazada; permite retirar la solicitud más antigua de cada categoría.
- `src/estructuras/Pila.js`: Pila LIFO enlazada; permite recuperar la asignación más reciente.
- `test/estructuras.test.js`: Verifica listas, cola y pila en operaciones normales y vacías.

## A03

- `src/estructuras/GrafoCapacidades.js`: Red dirigida de capacidades y cálculo de flujo máximo mediante Edmonds-Karp.
- `src/algoritmos/resultados.js`: Construye la red y traduce el flujo calculado a cobertura, déficit y saturación.
- `test/sistema.test.js`: Comprueba flujo, simulación, persistencia y ciclo de asignación.

## A04

- `src/servicios/servicioDistribucion.js`: Coordina el modelo académico de barrios, planificación e historial sin depender de la consola.
- `src/main.js`: Menú de consola que delega las operaciones al servicio académico.

## A05

- `web/src/App.jsx`: Coordina navegación por rol y actualización de datos; Pedidos reúne pendientes y aceptados.
- `web/src/components/Acceso.jsx`: Formulario de acceso y registro de clientes con control de visibilidad de contraseña.
- `web/src/components/Cisternas.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Dashboard.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Historial.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Mapa.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Pedidos.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Red.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Simulacion.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.

## A06

- `src/dominio/normalizarEscenario.js`: Valida el contrato del escenario antes de utilizarlo en el grafo o persistirlo.
- `src/persistencia/almacenamiento.js`: Centraliza lectura JSON y reemplazo mediante archivo temporal para reducir escrituras truncadas.
- `server/escenarios.js`: Separa los archivos de escenarios por identificador y reconstruye su estado.
- `test/sistema.test.js`: Comprueba flujo, simulación, persistencia y ciclo de asignación.

## A07

- `src/estructuras/ListaDoble.js`: Historial académico con cursor y enlaces bidireccionales.
- `src/estructuras/Pila.js`: Pila LIFO enlazada; permite recuperar la asignación más reciente.
- `src/servicios/servicioDistribucion.js`: Coordina el modelo académico de barrios, planificación e historial sin depender de la consola.
- `src/servicios/estadoFlota.js`: Deriva la disponibilidad y los viajes del historial del modelo académico.
- `src/servicios/pedidos.js`: Controla el ciclo operativo de pedidos, reservas, asignaciones y permisos de cancelación.
- `src/servicios/aceptacion.js`: Procesa solicitudes pendientes hasta que una restricción impide continuar.
- `server/flota.js`: Valida altas y bajas de cisternas y protege vehículos con entregas activas.
- `web/src/components/FlotaOperativa.jsx`: Captura datos del vehículo y su ubicación; solicita altas y bajas al servidor.
- `test/pedidos.test.js`: Comprueba reservas, propiedad, prioridad y transición de estados.

## A08

- `src/estructuras/GrafoCapacidades.js`: Red dirigida de capacidades y cálculo de flujo máximo mediante Edmonds-Karp.
- `src/algoritmos/resultados.js`: Construye la red y traduce el flujo calculado a cobertura, déficit y saturación.
- `src/servicios/indicadores.js`: Resume oferta, demanda vigente, entregas y déficit nominal de la jornada.
- `web/src/components/Indicadores.jsx`: Presenta los cuatro indicadores operativos calculados por el backend.
- `test/sistema.test.js`: Comprueba flujo, simulación, persistencia y ciclo de asignación.

## A09

- `src/server.js`: Punto de entrada auxiliar del servidor.
- `server/app.js`: Configura Express, autenticación, rutas académicas y operativas, y manejo de errores.
- `server/autenticacion.js`: Gestiona cuentas y sesiones; protege contraseñas con hash y sal.
- `server/pedidos.js`: Conecta operaciones HTTP con el servicio de pedidos y aplica permisos por rol.
- `web/src/api.js`: Centraliza peticiones HTTP y comunicación de errores al frontend.
- `test/api.test.js`: Prueba HTTP de autenticación, consultas y validación.

## A10

- `web/src/App.jsx`: Coordina navegación por rol y actualización de datos; Pedidos reúne pendientes y aceptados.
- `web/src/api.js`: Centraliza peticiones HTTP y comunicación de errores al frontend.
- `web/src/components/Acceso.jsx`: Formulario de acceso y registro de clientes con control de visibilidad de contraseña.
- `web/src/components/SolicitudCliente.jsx`: Captura nombres, dirección, litros y coordenadas para crear una solicitud.
- `web/src/components/ListaPedidos.jsx`: Presenta pedidos activos e historial del cliente y permite cancelar los propios.
- `web/src/components/FlotaOperativa.jsx`: Captura datos del vehículo y su ubicación; solicita altas y bajas al servidor.
- `web/src/components/Indicadores.jsx`: Presenta los cuatro indicadores operativos calculados por el backend.
- `web/src/components/TiempoPedido.jsx`: Consulta la duración vial de una asignación y muestra su disponibilidad.
- `web/src/components/Tabla.jsx`: Componente reutilizable de tabla del MVP académico.
- `web/src/components/PanelPedidosAdmin.jsx`: Vista administrativa unificada de pedidos con simulación e historial separados.
- `web/src/components/TarjetaPedidoAdmin.jsx`: Presenta detalles y acciones permitidas según el estado del pedido.
- `web/src/components/agruparPedidos.mjs`: Filtra y ordena pedidos para la interfaz sin alterar el orden de aceptación.
- `web/vite.config.js`: Configura el entorno de desarrollo y compilación de la interfaz.
- `web/src/style.css`: Estilos compartidos de formularios, navegación, tarjetas y mapas.
- `test/vista-pedidos.test.js`: Comprueba filtros y orden de la vista unificada sin navegador.
- `web/src/components/Cisternas.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Dashboard.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Historial.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Mapa.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Pedidos.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Red.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Simulacion.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.

## A11

- `src/persistencia/almacenamiento.js`: Centraliza lectura JSON y reemplazo mediante archivo temporal para reducir escrituras truncadas.
- `src/servicios/servicioDistribucion.js`: Coordina el modelo académico de barrios, planificación e historial sin depender de la consola.
- `server/escenarios.js`: Separa los archivos de escenarios por identificador y reconstruye su estado.
- `test/sistema.test.js`: Comprueba flujo, simulación, persistencia y ciclo de asignación.

## A12

- `src/estructuras/Cola.js`: Cola FIFO enlazada; permite retirar la solicitud más antigua de cada categoría.
- `src/servicios/servicioDistribucion.js`: Coordina el modelo académico de barrios, planificación e historial sin depender de la consola.
- `src/servicios/pedidos.js`: Controla el ciclo operativo de pedidos, reservas, asignaciones y permisos de cancelación.
- `src/servicios/aceptacion.js`: Procesa solicitudes pendientes hasta que una restricción impide continuar.
- `server/pedidos.js`: Conecta operaciones HTTP con el servicio de pedidos y aplica permisos por rol.
- `web/src/components/ListaPedidos.jsx`: Presenta pedidos activos e historial del cliente y permite cancelar los propios.
- `web/src/components/PanelPedidosAdmin.jsx`: Vista administrativa unificada de pedidos con simulación e historial separados.
- `web/src/components/TarjetaPedidoAdmin.jsx`: Presenta detalles y acciones permitidas según el estado del pedido.
- `web/src/components/agruparPedidos.mjs`: Filtra y ordena pedidos para la interfaz sin alterar el orden de aceptación.
- `test/pedidos.test.js`: Comprueba reservas, propiedad, prioridad y transición de estados.
- `test/vista-pedidos.test.js`: Comprueba filtros y orden de la vista unificada sin navegador.

## A13

- `src/algoritmos/simulador.js`: Evalúa cierres de fuentes o tramos sobre una copia independiente del escenario.
- `test/sistema.test.js`: Comprueba flujo, simulación, persistencia y ciclo de asignación.

## A14

- `server/app.js`: Configura Express, autenticación, rutas académicas y operativas, y manejo de errores.
- `server/autenticacion.js`: Gestiona cuentas y sesiones; protege contraseñas con hash y sal.
- `server/flota.js`: Valida altas y bajas de cisternas y protege vehículos con entregas activas.
- `server/pedidos.js`: Conecta operaciones HTTP con el servicio de pedidos y aplica permisos por rol.
- `test/api.test.js`: Prueba HTTP de autenticación, consultas y validación.

## A15

- `web/src/components/SolicitudCliente.jsx`: Captura nombres, dirección, litros y coordenadas para crear una solicitud.
- `web/src/components/ListaPedidos.jsx`: Presenta pedidos activos e historial del cliente y permite cancelar los propios.
- `web/src/components/FlotaOperativa.jsx`: Captura datos del vehículo y su ubicación; solicita altas y bajas al servidor.
- `web/src/components/MapaPedido.jsx`: Gestiona el mapa Leaflet, selección de coordenadas y dibujo de rutas OSRM.
- `web/src/components/rutaVial.js`: Centraliza la consulta de rutas viales y el formato de duración.
- `web/src/components/TiempoPedido.jsx`: Consulta la duración vial de una asignación y muestra su disponibilidad.
- `web/src/components/TarjetaPedidoAdmin.jsx`: Presenta detalles y acciones permitidas según el estado del pedido.
- `web/src/components/Cisternas.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Dashboard.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Historial.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Mapa.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Pedidos.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Red.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.
- `web/src/components/Simulacion.jsx`: Componente histórico del MVP anterior; no forma parte de la navegación operativa actual.

## A16

- `src/main.js`: Menú de consola que delega las operaciones al servicio académico.
- `README.md` y `docs/`: instalación, contrato y límites.

## A17

- `src/estructuras/ListaSimple.js`: Lista enlazada de solicitudes del modelo académico; mantiene cabeza, cola y longitud.
- `src/estructuras/ListaDoble.js`: Historial académico con cursor y enlaces bidireccionales.
- `src/estructuras/Cola.js`: Cola FIFO enlazada; permite retirar la solicitud más antigua de cada categoría.
- `src/estructuras/Pila.js`: Pila LIFO enlazada; permite recuperar la asignación más reciente.
- `src/servicios/pedidos.js`: Controla el ciclo operativo de pedidos, reservas, asignaciones y permisos de cancelación.
- `test/pedidos.test.js`: Comprueba reservas, propiedad, prioridad y transición de estados.
- `test/sistema.test.js`: Comprueba flujo, simulación, persistencia y ciclo de asignación.

## A18

- `src/estructuras/GrafoCapacidades.js`: Red dirigida de capacidades y cálculo de flujo máximo mediante Edmonds-Karp.
- `test/rendimiento.test.js`: Mide tiempo y variación de memoria en redes sintéticas.

## A19

- `src/server.js`: Punto de entrada auxiliar del servidor.
- `server/app.js`: Configura Express, autenticación, rutas académicas y operativas, y manejo de errores.
- `web/vite.config.js`: Configura el entorno de desarrollo y compilación de la interfaz.
- `test/api.test.js`: Prueba HTTP de autenticación, consultas y validación.
- `.github/workflows/test.yml`: ejecución de pruebas en CI.

## A20

- `web/src/App.jsx`: Coordina navegación por rol y actualización de datos; Pedidos reúne pendientes y aceptados.
- `web/src/components/PanelPedidosAdmin.jsx`: Vista administrativa unificada de pedidos con simulación e historial separados.
- `web/src/style.css`: Estilos compartidos de formularios, navegación, tarjetas y mapas.
- `test/vista-pedidos.test.js`: Comprueba filtros y orden de la vista unificada sin navegador.

