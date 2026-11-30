
const test = require('node:test');
const assert = require('node:assert/strict');

const NodoSimple = require('../src/estructuras/NodoSimple');
const NodoDoble = require('../src/estructuras/NodoDoble');
const ListaSimple = require('../src/estructuras/ListaSimple');
const ListaDoble = require('../src/estructuras/ListaDoble');
const Pila = require('../src/estructuras/Pila');
const Cola = require('../src/estructuras/Cola');

// PRUEBAS DE NODOS
test('NodoSimple almacena datos y referencia al siguiente', () => {
  const nodo = new NodoSimple(10);

  assert.equal(nodo.dato, 10);
  assert.equal(nodo.siguiente, null);
});

test('NodoDoble almacena datos y referencias anterior y siguiente', () => {
  const nodo = new NodoDoble(20);

  assert.equal(nodo.dato, 20);
  assert.equal(nodo.anterior, null);
  assert.equal(nodo.siguiente, null);
});

// PRUEBAS DE LISTA SIMPLE
test('ListaSimple inserta al inicio y al final', () => {
  const lista = new ListaSimple();

  lista.insertarInicio({ id: 2 });
  lista.insertarInicio({ id: 1 });
  lista.insertarFinal({ id: 3 });

  assert.deepEqual(lista.aArreglo(), [
    { id: 1 },
    { id: 2 },
    { id: 3 }
  ]);
  assert.equal(lista.longitud, 3);
  assert.equal(lista.cabeza.dato.id, 1);
  assert.equal(lista.cola.dato.id, 3);
});

test('ListaSimple busca elementos por id', () => {
  const lista = new ListaSimple();

  lista.insertarFinal({ id: 1 });
  lista.insertarFinal({ id: 2 });

  assert.deepEqual(lista.buscarPorId(2), { id: 2 });
  assert.equal(lista.buscarPorId(99), null);
});

test('ListaSimple elimina cabeza, cola y único nodo', () => {
  const lista = new ListaSimple();

  lista.insertarFinal({ id: 1 });
  lista.insertarFinal({ id: 2 });
  lista.insertarFinal({ id: 3 });

  assert.deepEqual(lista.eliminarPorId(1), { id: 1 });
  assert.equal(lista.cabeza.dato.id, 2);

  assert.deepEqual(lista.eliminarPorId(3), { id: 3 });
  assert.equal(lista.cola.dato.id, 2);

  assert.deepEqual(lista.eliminarPorId(2), { id: 2 });
  assert.equal(lista.cabeza, null);
  assert.equal(lista.cola, null);
  assert.equal(lista.longitud, 0);
  assert.equal(lista.eliminarPorId(99), null);
});

// PRUEBAS DE LISTA DOBLE
test('ListaDoble avanza y retrocede entre nodos', () => {
  const lista = new ListaDoble();

  lista.insertarFinal(1);
  lista.insertarFinal(2);
  lista.insertarFinal(3);

  assert.equal(lista.obtenerActual(), 1);
  assert.equal(lista.avanzar(), 2);
  assert.equal(lista.avanzar(), 3);
  assert.equal(lista.avanzar(), 3);
  assert.equal(lista.retroceder(), 2);
  assert.equal(lista.retroceder(), 1);
  assert.equal(lista.retroceder(), 1);
});

test('ListaDoble elimina nodo único, cabeza y cola', () => {
  const lista = new ListaDoble();

  lista.insertarFinal(1);
  assert.equal(lista.eliminarActual(), 1);
  assert.equal(lista.longitud, 0);
  assert.equal(lista.cabeza, null);
  assert.equal(lista.cola, null);
  assert.equal(lista.obtenerActual(), null);

  lista.insertarFinal(2);
  lista.insertarFinal(3);
  lista.insertarFinal(4);

  assert.equal(lista.eliminarActual(), 2);
  assert.equal(lista.cabeza.dato, 3);
  assert.equal(lista.cabeza.anterior, null);

  lista.actual = lista.cola;
  assert.equal(lista.eliminarActual(), 4);
  assert.equal(lista.cola.dato, 3);
  assert.equal(lista.cola.siguiente, null);

  assert.equal(lista.longitud, 1);
  assert.deepEqual(lista.aArreglo(), [3]);
});

// PRUEBAS DE PILA
test('Pila cumple LIFO y controla estado vacío y longitud', () => {
  const pila = new Pila();

  assert.equal(pila.estaVacia(), true);
  assert.equal(pila.verCima(), null);
  assert.equal(pila.desapilar(), null);
  assert.equal(pila.longitud, 0);

  pila.apilar(10);
  pila.apilar(20);
  pila.apilar(30);

  assert.equal(pila.longitud, 3);
  assert.equal(pila.verCima(), 30);
  assert.equal(pila.desapilar(), 30);
  assert.equal(pila.desapilar(), 20);
  assert.equal(pila.desapilar(), 10);

  assert.equal(pila.estaVacia(), true);
  assert.equal(pila.longitud, 0);
});

// PRUEBAS DE COLA
test('Cola cumple FIFO y controla estado vacío y longitud', () => {
  const cola = new Cola();

  assert.equal(cola.estaVacia(), true);
  assert.equal(cola.verFrente(), null);
  assert.equal(cola.desencolar(), null);
  assert.equal(cola.longitud, 0);

  cola.encolar(10);
  cola.encolar(20);
  cola.encolar(30);

  assert.equal(cola.longitud, 3);
  assert.equal(cola.verFrente(), 10);
  assert.equal(cola.desencolar(), 10);
  assert.equal(cola.desencolar(), 20);
  assert.equal(cola.desencolar(), 30);

  assert.equal(cola.estaVacia(), true);
  assert.equal(cola.longitud, 0);
  assert.equal(cola.frente, null);
  assert.equal(cola.final, null);
});
