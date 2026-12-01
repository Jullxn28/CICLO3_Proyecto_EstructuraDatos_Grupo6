# Pruebas de la versión local
Node.js v22.16.0. Prueba HTTP omitida porque Express no está instalado. No se comprobó navegador ni CI.
```text

> agua-loja-estructuras@1.0.0 test
> node --test

TAP version 13
# Subtest: API: autenticación, consulta, simulación y validación
ok 1 - API: autenticación, consulta, simulación y validación # SKIP Express no instalado
  ---
  duration_ms: 0.705633
  type: 'test'
  ...
# Subtest: lista simple: extremos, búsqueda y vacío
ok 2 - lista simple: extremos, búsqueda y vacío
  ---
  duration_ms: 1.35473
  type: 'test'
  ...
# Subtest: lista doble: navegación y eliminación
ok 3 - lista doble: navegación y eliminación
  ---
  duration_ms: 0.687625
  type: 'test'
  ...
# Subtest: FIFO y LIFO
ok 4 - FIFO y LIFO
  ---
  duration_ms: 0.734475
  type: 'test'
  ...
# {"n":10,"ms":1.1441630000000025,"deltaHeap":166776,"node":"v22.16.0"}
# {"n":100,"ms":4.4943349999999995,"deltaHeap":924832,"node":"v22.16.0"}
# {"n":300,"ms":20.949965000000006,"deltaHeap":937488,"node":"v22.16.0"}
# Subtest: benchmark reproducible
ok 5 - benchmark reproducible
  ---
  duration_ms: 28.949236
  type: 'test'
  ...
# Subtest: flujo, conservación, saturación y cobertura local
ok 6 - flujo, conservación, saturación y cobertura local
  ---
  duration_ms: 2.469738
  type: 'test'
  ...
# Subtest: simulación aislada y capacidad inválida
ok 7 - simulación aislada y capacidad inválida
  ---
  duration_ms: 1.040216
  type: 'test'
  ...
# Subtest: ciclo FIFO, LIFO, confirmación, límites y repetición
ok 8 - ciclo FIFO, LIFO, confirmación, límites y repetición
  ---
  duration_ms: 2.920376
  type: 'test'
  ...
# Subtest: persistencia y reinicio
ok 9 - persistencia y reinicio
  ---
  duration_ms: 3.848684
  type: 'test'
  ...
1..9
# tests 9
# suites 0
# pass 8
# fail 0
# cancelled 0
# skipped 1
# todo 0
# duration_ms 115.279451
```


## A18 — Mediciones de rendimiento (Integrante 3)

Mediciones propias, hechas el 30 de noviembre de 2026. No se reutilizan números de otras máquinas ni de las secciones anteriores de este archivo.

### Entorno
- Equipo: laptop con CachyOS (kernel 7.3.5-2-cachyos), 13 GiB de RAM, CPU: AMD Ryzen 5 7520U with Radeon Graphics
- Node.js: v26.13.1
- Datos de entrada: red sintética generada por `test/rendimiento.test.js` (una fuente `F1`, `n` barrios con demanda de 100 L/día, conexión `F1 -> Bi` de 100 L/día y conexión `S -> F1` de `n × 100` L/día).
- Comando (5 repeticiones, un proceso de Node por repetición):

```bash
for i in 1 2 3 4 5; do node --test test/rendimiento.test.js 2>&1 | grep '"n"'; done
```

### Tamaño de la red
La red incluye los nodos `S` y `T`, la fuente `F1` y los `n` barrios, y las aristas `S -> F1`, `F1 -> Bi` y `Bi -> T`.

| n (barrios) | V (nodos) = n + 3 | E (aristas) = 2n + 1 | Flujo esperado (L/día) |
|---|---|---|---|
| 10 | 13 | 21 | 1 000 |
| 100 | 103 | 201 | 10 000 |
| 300 | 303 | 601 | 30 000 |

### Tiempos medidos (ms por llamada a `analizar`)

| Repetición | n = 10 | n = 100 | n = 300 |
|---|---|---|---|
| 1 | 8,34 | 12,13 | 27,87 |
| 2 | 3,52 | 10,97 | 28,64 |
| 3 | 6,45 | 11,06 | 25,72 |
| 4 | 6,35 | 10,84 | 26,67 |
| 5 | 7,65 | 10,83 | 26,06 |
| **Mediana** | **6,45** | **10,97** | **26,67** |
| Mínimo – máximo | 3,52 – 8,34 | 10,83 – 12,13 | 25,72 – 28,64 |

### Memoria
La prueba registra `deltaHeap`, la diferencia de `process.memoryUsage().heapUsed` antes y después de `analizar`. Las medianas de las 5 repeticiones fueron −355 008 B (n = 10), 927 392 B (n = 100) y −444 936 B (n = 300).

Los valores negativos indican que el recolector de basura de Node actuó durante la medición, por lo que este dato **no es un consumo de memoria confiable** y cambia según el entorno y el momento de ejecución. Se lo registra como referencia, no como garantía.

### Invariantes verificadas
En cada tamaño, `rendimiento.test.js` comprueba que el flujo máximo sea igual a `n × 100` y que sea menor o igual que la oferta y que la demanda. Si alguna condición falla, la prueba falla.

Este benchmark no mide la conservación de flujo en nodos intermedios.

### Complejidad teórica frente a lo observado
Edmonds–Karp tiene complejidad O(V·E²) en el peor caso. Es una cota superior, no una predicción del tiempo.

En esta red, V y E crecen de forma lineal con `n`, y el algoritmo encuentra aproximadamente `n` caminos de aumento, cada uno con una búsqueda en anchura de costo O(E). Por eso la cota teórica no se alcanza.

Entre n = 100 y n = 300 (tres veces más barrios) la mediana pasó de 10,97 ms a 26,67 ms, es decir, creció alrededor de 2,4 veces. Con solo tres tamaños, tiempos de pocos milisegundos y costos fijos (construcción y validación del grafo, calentamiento de Node), no se puede deducir el orden de crecimiento ni extrapolar a redes mayores.

### Limitaciones
- El tiempo medido incluye la validación del escenario y la construcción del grafo, no solo el cálculo del flujo.
- Se probó una sola topología (una fuente con `n` barrios).
- La laptop tenía otras aplicaciones abiertas durante las pruebas (unos 6,2 GiB de RAM en uso).
- Cinco repeticiones no bastan para garantizar rendimiento; son una referencia de este equipo.
