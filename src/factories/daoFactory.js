// Capa de composición (factory): única fuente de instancias de DAO, compartidas por toda la app para que haya un solo estado.
const VehiculoDAOMemoria = require('../daos/VehiculoDAOMemoria');
const EstacionDAOMemoria = require('../daos/EstacionDAOMemoria');

const vehiculoDAO = new VehiculoDAOMemoria();
const estacionDAO = new EstacionDAOMemoria();

module.exports = { vehiculoDAO, estacionDAO };
