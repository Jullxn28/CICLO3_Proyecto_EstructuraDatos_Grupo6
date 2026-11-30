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
