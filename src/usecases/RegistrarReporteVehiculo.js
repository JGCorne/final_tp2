// Capa de casos de uso (aplicación): orquesta validar, guardar y recomendar estación; depende solo de modelos y de los DAOs inyectados.
const Vehiculo = require('../models/Vehiculo');
const { distancia, autonomia } = require('../models/calculos');

const UMBRAL_BATERIA = 25;

class RegistrarReporteVehiculo {
  constructor(vehiculoDAO, estacionDAO) {
    this.vehiculoDAO = vehiculoDAO;
    this.estacionDAO = estacionDAO;
  }

  ejecutar(datos) {
    // Si la validación falla lanza antes de tocar el DAO.
    const reporte = new Vehiculo(datos);

    const existente = this.vehiculoDAO.buscarPorId(reporte.id);
    let vehiculo;
    if (existente) {
      existente.actualizarDesde(reporte);
      vehiculo = existente;
    } else {
      vehiculo = reporte;
    }
    this.vehiculoDAO.guardar(vehiculo);

    return { creado: !existente, recomendacion: this.recomendar(vehiculo) };
  }

  recomendar(vehiculo) {
    if (!(vehiculo.bateria < UMBRAL_BATERIA)) return null;

    const alcance = autonomia(vehiculo.bateria);
    let mejor = null;
    for (const estacion of this.estacionDAO.listar()) {
      if (estacion.conector !== vehiculo.conector) continue;
      const d = distancia(vehiculo.x, vehiculo.y, estacion.x, estacion.y);
      if (d <= alcance && (mejor === null || d < mejor.distancia)) {
        mejor = {
          idEstacion: estacion.idEstacion,
          nombre: estacion.nombre,
          distancia: d,
          autonomia: alcance,
        };
      }
    }
    return mejor;
  }
}

module.exports = RegistrarReporteVehiculo;
