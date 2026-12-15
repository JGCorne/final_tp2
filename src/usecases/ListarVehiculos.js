// Capa de casos de uso (aplicación): devuelve los vehículos en el formato público (fecha ISO), sin conocer HTTP.
class ListarVehiculos {
  constructor(vehiculoDAO) {
    this.vehiculoDAO = vehiculoDAO;
  }

  ejecutar() {
    return this.vehiculoDAO.listar().map((v) => ({
      id: v.id,
      x: v.x,
      y: v.y,
      bateria: v.bateria,
      conector: v.conector,
      fechaActualizacion: v.fechaActualizacion.toISOString(),
    }));
  }
}

module.exports = ListarVehiculos;
