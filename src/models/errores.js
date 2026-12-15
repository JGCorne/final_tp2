// Capa de modelos (dominio): define el error de negocio propio, sin depender de Express ni de infraestructura.
class ErrorDeValidacion extends Error {
  constructor(mensaje) {
    super(mensaje);
    this.name = 'ErrorDeValidacion';
  }
}

module.exports = { ErrorDeValidacion };
