
/**
 * A12: Gestiona la prioridad entre pedidos normales y prioritarios.
 * Máximo tres turnos prioritarios cuando existen pedidos normales.
 */

function seleccionarSiguiente(prioritarios, normales, turnosPrioritarios = 0) {
    if (prioritarios.estaVacia() && normales.estaVacia()) {
        return null;
    }

    if (prioritarios.estaVacia()) {
        return {
            pedido: normales.desencolar(),
            categoria: 'normal',
            turnosPrioritarios: 0
        };
    }

    if (normales.estaVacia()) {
        return {
            pedido: prioritarios.desencolar(),
            categoria: 'prioritario',
            turnosPrioritarios: 0
        };
    }

    if (turnosPrioritarios < 3) {
        return {
            pedido: prioritarios.desencolar(),
            categoria: 'prioritario',
            turnosPrioritarios: turnosPrioritarios + 1
        };
    }

    return {
        pedido: normales.desencolar(),
        categoria: 'normal',
        turnosPrioritarios: 0
    };
}

module.exports = { seleccionarSiguiente };
