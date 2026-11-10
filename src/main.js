"use strict";
const fs = require('node:fs');
const path = require('node:path');
const readline = require('node:readline');
const ListaSimple = require('./estructuras/ListaSimple');
const ListaDoble = require('./estructuras/ListaDoble');
const Cola = require('./estructuras/Cola');
const Pila = require('./estructuras/Pila');
const GrafoCapacidades = require('./estructuras/GrafoCapacidades');

const DIR = path.join(__dirname, '..', 'datos');
const escenario = JSON.parse(fs.readFileSync(path.join(DIR, 'escenario.json'), 'utf8'));
const solicitudes = new ListaSimple();
const historial = new ListaDoble();
const cola = new Cola();
const pila = new Pila();
const cisternas = escenario.cisternas.map(c => ({ ...c, viajesRealizados: 0 }));
const barrios = new Map(escenario.barrios.map(b => [b.id, b]));
let numeroEntrega = 1;

function validarLitros(valor) {
  return Number.isSafeInteger(valor) && valor > 0;
}
function agregarSolicitud(s) {
  if (typeof s.id !== 'string' || !s.id.trim() || typeof s.nombre !== 'string' || !s.nombre.trim() || !validarLitros(s.demandaLitrosDia)) throw new Error('Solicitud inválida');
  if (solicitudes.buscarPorId(s.id)) throw new Error(`Solicitud repetida: ${s.id}`);
  const registro = { id: s.id, nombre: s.nombre.trim(), demandaLitrosDia: s.demandaLitrosDia, pendienteLitros: s.demandaLitrosDia };
  solicitudes.insertarFinal(registro);
  return registro;
}
function cargarSolicitudes() {
  const archivo = path.join(DIR, 'solicitudes.jsonl');
  for (const [i, linea] of fs.readFileSync(archivo, 'utf8').split(/\r?\n/).entries()) {
    if (!linea.trim()) continue;
    try { agregarSolicitud(JSON.parse(linea)); }
    catch (e) { throw new Error(`Error en solicitudes.jsonl línea ${i + 1}: ${e.message}`); }
  }
}
function crearGrafo() {
  const grafo = new GrafoCapacidades();
  grafo.agregarNodo('S', 'origen', 'Centro de abastecimiento');
  grafo.agregarNodo('T', 'sumidero', 'Demanda total');
  for (const f of new Set(escenario.conexiones.flatMap(c => [c.origen, c.destino]).filter(id => id.startsWith('F')))) grafo.agregarNodo(f, 'fuente', f);
  for (const b of escenario.barrios) grafo.agregarNodo(b.id, 'barrio', b.nombre);
  for (const c of escenario.conexiones) grafo.agregarConexion(c.origen, c.destino, c.capacidadLitrosDia);
  for (const b of escenario.barrios) grafo.agregarConexion(b.id, 'T', b.demandaLitrosDia);
  return grafo;
}
function analizarRed() {
  const resultado = crearGrafo().calcularFlujoMaximo('S', 'T');
  const flujosPorBarrio = escenario.barrios.map(b => ({
    id: b.id, nombre: b.nombre, demandaLitrosDia: b.demandaLitrosDia,
    flujoLitrosDia: resultado.flujosPorConexion.find(a => a.origen === b.id && a.destino === 'T').flujoLitrosDia
  }));
  return { ...resultado, flujosPorBarrio };
}
function planificar() {
  const red = analizarRed();
  const capacidadPorBarrio = new Map(red.flujosPorBarrio.map(b => [b.id, b.flujoLitrosDia]));
  const asignadoPorBarrio = new Map();
  for (const e of historial.aArreglo()) if (e.estado !== 'Cancelada' && capacidadPorBarrio.has(e.barrioId)) {
    asignadoPorBarrio.set(e.barrioId, (asignadoPorBarrio.get(e.barrioId) || 0) + e.litros);
  }
  // FIFO: respetar el orden de registro de solicitudes.
  for (const s of solicitudes.aArreglo()) if (s.pendienteLitros > 0) cola.encolar(s);
  let creadas = 0;
  while (!cola.estaVacia()) {
    const s = cola.desencolar();
    let permitido = Math.max(0, (capacidadPorBarrio.get(s.id) || 0) - (asignadoPorBarrio.get(s.id) || 0));
    while (s.pendienteLitros > 0 && permitido > 0) {
      const c = cisternas.find(c => c.disponible && c.viajesRealizados < c.viajesMaximosDia && validarLitros(c.capacidadLitros));
      if (!c) break;
      const litros = Math.min(s.pendienteLitros, permitido, c.capacidadLitros);
      const entrega = { id: numeroEntrega++, barrioId: s.id, barrio: s.nombre, placa: c.placa, litros, estado: 'Asignada' };
      historial.insertarFinal(entrega);
      pila.apilar(entrega.id);
      c.viajesRealizados++;
      c.disponible = false;
      s.pendienteLitros -= litros;
      permitido -= litros;
      asignadoPorBarrio.set(s.id, (asignadoPorBarrio.get(s.id) || 0) + litros);
      creadas++;
      console.log(`Entrega #${entrega.id}: ${c.placa} -> ${s.nombre}: ${litros} L`);
    }
  }
  console.log(`Asignaciones nuevas: ${creadas}. Confirma las entregas para liberar cisternas.`);
  return creadas;
}
function confirmarEntrega(id) {
  const e = historial.aArreglo().find(e => e.id === id);
  if (!e || e.estado !== 'Asignada') return false;
  e.estado = 'Entregada';
  const c = cisternas.find(c => c.placa === e.placa);
  if (c) c.disponible = true;
  return true;
}
function cancelarUltimaAsignacion() {
  while (!pila.estaVacia()) {
    const id = pila.desapilar();
    const e = historial.aArreglo().find(e => e.id === id);
    if (!e || e.estado !== 'Asignada') continue;
    e.estado = 'Cancelada';
    const s = solicitudes.buscarPorId(e.barrioId);
    if (s) s.pendienteLitros += e.litros;
    const c = cisternas.find(c => c.placa === e.placa);
    if (c) { c.disponible = true; c.viajesRealizados--; }
    return e;
  }
  return null;
}
function reporte() {
  console.log('\nSOLICITUDES'); console.table(solicitudes.aArreglo());
  console.log('CISTERNAS'); console.table(cisternas);
  console.log('HISTORIAL'); console.table(historial.aArreglo());
  const entregados = historial.aArreglo().filter(e => e.estado === 'Entregada').reduce((n,e) => n + e.litros, 0);
  console.log(`Litros entregados confirmados: ${entregados}`);
}
async function main() {
  cargarSolicitudes();
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const preguntar = mensaje => new Promise(resolve => rl.question(mensaje, resolve));
  try {
    let opcion = '';
    while (opcion !== '0') {
      console.log('\n=== DISTRIBUCIÓN DE AGUA POR CISTERNAS - LOJA ===');
      console.log('1. Ver solicitudes y cisternas\n2. Analizar flujo máximo de la red\n3. Planificar asignaciones\n4. Confirmar entrega\n5. Cancelar última asignación\n6. Registrar solicitud\n7. Reporte\n0. Salir');
      opcion = (await preguntar('Opción: ')).trim();
      try {
        switch (opcion) {
          case '1': console.table(solicitudes.aArreglo()); console.table(cisternas); break;
          case '2': console.log(JSON.stringify(analizarRed(), null, 2)); break;
          case '3': planificar(); break;
          case '4': {
            const id = Number(await preguntar('Número de entrega: '));
            console.log(confirmarEntrega(id) ? 'Entrega confirmada.' : 'No existe una asignación pendiente con ese número.'); break;
          }
          case '5': console.log(cancelarUltimaAsignacion() || 'No hay asignaciones para cancelar.'); break;
          case '6': {
            const id = (await preguntar('ID del barrio: ')).trim();
            const nombre = (await preguntar('Nombre: ')).trim();
            const demandaLitrosDia = Number(await preguntar('Litros solicitados: '));
            agregarSolicitud({ id, nombre, demandaLitrosDia });
            console.log('Solicitud registrada. Para un barrio nuevo, agrega también conexiones en escenario.json.'); break;
          }
          case '7': reporte(); break;
          case '0': break;
          default: console.log('Opción no válida.');
        }
      } catch (error) { console.error('Error:', error.message); }
    }
  } finally { rl.close(); }
}
if (require.main === module) main().catch(e => { console.error(e); process.exitCode = 1; });
module.exports = { agregarSolicitud, cargarSolicitudes, crearGrafo, analizarRed, planificar, confirmarEntrega, cancelarUltimaAsignacion, reporte, solicitudes, historial, cisternas };
