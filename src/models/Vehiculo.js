// Capa de modelos (dominio): la entidad Vehiculo concentra las reglas de validación del negocio para que valgan siempre, sin importar quién la cree.
const { ErrorDeValidacion } = require('./errores');

const CONECTORES_VALIDOS = ['Tipo2', 'CCS'];
const REGEX_ID = /^[A-Za-z0-9]{6}$/;

const esNumeroFinito = (valor) => typeof valor === 'number' && Number.isFinite(valor);

class Vehiculo {
  constructor(datos) {
    if (datos === null || typeof datos !== 'object' || Array.isArray(datos)) {
      throw new ErrorDeValidacion('El reporte debe ser un objeto');
    }
    const { id, x, y, bateria, conector } = datos;

    if (typeof id !== 'string' || !REGEX_ID.test(id)) {
      throw new ErrorDeValidacion('id debe ser un string alfanumérico de 6 caracteres');
    }
    if (!esNumeroFinito(x) || !esNumeroFinito(y)) {
      throw new ErrorDeValidacion('x e y deben ser números finitos');
    }
    if (!esNumeroFinito(bateria) || bateria < 0 || bateria > 100) {
      throw new ErrorDeValidacion('bateria debe ser un número entre 0 y 100');
    }
    if (!CONECTORES_VALIDOS.includes(conector)) {
      throw new ErrorDeValidacion('conector debe ser "Tipo2" o "CCS"');
    }

    this.id = id;
    this.x = x;
    this.y = y;
    this.bateria = bateria;
    this.conector = conector;
    this.fechaActualizacion = new Date();
  }

  // Copia solo los datos mutables de un reporte ya validado; el id no cambia.
  actualizarDesde(otro) {
    this.x = otro.x;
    this.y = otro.y;
    this.bateria = otro.bateria;
    this.conector = otro.conector;
    this.fechaActualizacion = otro.fechaActualizacion;
  }
}

module.exports = Vehiculo;
