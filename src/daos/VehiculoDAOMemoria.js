// Capa de acceso a datos (DAO): persiste vehículos en memoria detrás de una interfaz que los casos de uso pueden usar sin conocer el almacenamiento.
class VehiculoDAOMemoria {
  constructor() {
    this.vehiculos = new Map();
  }

  buscarPorId(id) {
    return this.vehiculos.get(id) || null;
  }

  guardar(vehiculo) {
    this.vehiculos.set(vehiculo.id, vehiculo);
    return vehiculo;
  }

  listar() {
    return Array.from(this.vehiculos.values());
  }
}

module.exports = VehiculoDAOMemoria;
