// Capa de modelos (dominio): entidad Estacion de recarga, datos puros sin lógica de infraestructura.
class Estacion {
  constructor({ idEstacion, nombre, x, y, conector }) {
    this.idEstacion = idEstacion;
    this.nombre = nombre;
    this.x = x;
    this.y = y;
    this.conector = conector;
  }
}

module.exports = Estacion;
