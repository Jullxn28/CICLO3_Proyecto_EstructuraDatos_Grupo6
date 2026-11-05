// TDA Grafo dirigido: nodos = fuentes/barrios, aristas = capacidades en L/día.
// Usa listas de adyacencia (Map de arreglos), no matriz V x V.
class GrafoCapacidades {
  constructor() {
    this.nodos = new Map();
    this.adyacencia = new Map();
  }

  agregarNodo(id, tipo, nombre) {
    if (!id || this.nodos.has(id)) throw new Error(`ID inválido o repetido: ${id}`);
    this.nodos.set(id, { id, tipo, nombre });
    this.adyacencia.set(id, []);
  }

  agregarConexion(origen, destino, capacidadLitrosDia) {
    this.validarConexion(origen, destino, capacidadLitrosDia);
    if (this.adyacencia.get(origen).some(arista => arista.destino === destino)) {
      throw new Error('Ya existe una conexión entre esos nodos');
    }
    this.adyacencia.get(origen).push({ origen, destino, capacidadLitrosDia });
  }

  modificarCapacidad(origen, destino, nuevaCapacidad) {
    this.validarConexion(origen, destino, nuevaCapacidad);
    const arista = this.adyacencia.get(origen).find(a => a.destino === destino);
    if (!arista) throw new Error('La conexión no existe');
    arista.capacidadLitrosDia = nuevaCapacidad;
  }

  validarConexion(origen, destino, capacidad) {
    if (!this.nodos.has(origen) || !this.nodos.has(destino)) {
      throw new Error('Los dos nodos deben estar registrados');
    }
    if (origen === destino) throw new Error('No se admiten conexiones al mismo nodo');
    if (!Number.isFinite(capacidad) || capacidad < 0) {
      throw new Error('La capacidad debe ser un número no negativo');
    }
  }

  obtenerConexiones() {
    return [...this.adyacencia.values()].flatMap(lista => lista.map(a => ({ ...a })));
  }
}
module.exports = GrafoCapacidades;
