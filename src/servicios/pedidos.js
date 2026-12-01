
/**
 * A12: Gestión de pedidos.
 * FIFO por categoría, prioridad máxima de tres turnos,
 * cancelación por propietario e historial independiente.
 */

const Cola = require('../estructuras/Cola');
const { seleccionarSiguiente } = require('./aceptacion');

class ServicioPedidos {
    constructor() {
        this.prioritarios = new Cola();
        this.normales = new Cola();
        this.pedidos = [];
        this.historial = [];
        this.turnosPrioritarios = 0;
        this.siguienteId = 1;
    }

    registrar(datos) {
        if (!datos || !datos.propietario || !datos.barrioId) {
            throw Error('Datos del pedido incompletos');
        }

        if (!Number.isInteger(datos.litros) || datos.litros <= 0) {
            throw Error('Cantidad de litros inválida');
        }

        const pedido = {
            id: this.siguienteId++,
            propietario: datos.propietario,
            barrioId: datos.barrioId,
            litros: datos.litros,
            estado: 'Pendiente',
            categoria: datos.litros <= 1000 ? 'prioritario' : 'normal',
            fechaRegistro: new Date().toISOString()
        };

        this.pedidos.push(pedido);

        if (pedido.categoria === 'prioritario') {
            this.prioritarios.encolar(pedido);
        } else {
            this.normales.encolar(pedido);
        }

        return pedido;
    }

    siguiente() {
        const resultado = seleccionarSiguiente(
            this.prioritarios,
            this.normales,
            this.turnosPrioritarios
        );

        if (!resultado) return null;

        this.turnosPrioritarios = resultado.turnosPrioritarios;
        resultado.pedido.estado = 'Aceptado';

        this.historial.push({
            ...resultado.pedido,
            estado: 'Aceptado'
        });

        return resultado.pedido;
    }

    cancelar(id, propietario) {
        const pedido = this.pedidos.find(
            p => p.id === id && p.propietario === propietario
        );

        if (!pedido) {
            throw Error('Pedido inexistente o propietario incorrecto');
        }

        if (pedido.estado === 'Confirmado' || pedido.estado === 'Entregado') {
            throw Error('No se puede cancelar un pedido confirmado');
        }

        if (pedido.estado === 'Cancelado') {
            throw Error('El pedido ya está cancelado');
        }

        pedido.estado = 'Cancelado';

        this.reconstruirColas();

        this.historial.push({
            ...pedido,
            estado: 'Cancelado'
        });

        return pedido;
    }

    confirmar(id) {
        const pedido = this.pedidos.find(p => p.id === id);

        if (!pedido || pedido.estado !== 'Aceptado') {
            throw Error('El pedido no está aceptado');
        }

        pedido.estado = 'Confirmado';

        this.historial.push({
            ...pedido,
            estado: 'Confirmado'
        });

        return pedido;
    }

    reconstruirColas() {
        this.prioritarios = new Cola();
        this.normales = new Cola();

        for (const pedido of this.pedidos) {
            if (pedido.estado !== 'Pendiente') continue;

            if (pedido.categoria === 'prioritario') {
                this.prioritarios.encolar(pedido);
            } else {
                this.normales.encolar(pedido);
            }
        }
    }

    procesarCola() {
        return this.siguiente();
    }

    pedidosActivos() {
        return this.pedidos.filter(
            p => !['Cancelado', 'Entregado'].includes(p.estado)
        );
    }

    obtenerHistorial() {
        return structuredClone(this.historial);
    }
}

module.exports = ServicioPedidos;
