// Capa de composición (factory): arma cada caso de uso inyectándole los DAOs compartidos, así nadie más hace `new`.
const { vehiculoDAO, estacionDAO } = require('./daoFactory');
const RegistrarReporteVehiculo = require('../usecases/RegistrarReporteVehiculo');
const ListarVehiculos = require('../usecases/ListarVehiculos');

const registrarReporteVehiculo = new RegistrarReporteVehiculo(vehiculoDAO, estacionDAO);
const listarVehiculos = new ListarVehiculos(vehiculoDAO);

module.exports = { registrarReporteVehiculo, listarVehiculos };
