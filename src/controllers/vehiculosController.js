// Capa de controladores (MVC): traduce req/res a llamadas al caso de uso y viceversa, sin lógica de negocio.
const { ErrorDeValidacion } = require('../models/errores');

const crearVehiculosController = ({ registrarReporteVehiculo, listarVehiculos }) => ({
  registrar(req, res, next) {
    try {
      const { creado, recomendacion } = registrarReporteVehiculo.ejecutar(req.body);
      res.status(creado ? 201 : 200).json({ guardado: true, recomendacion });
    } catch (err) {
      if (err instanceof ErrorDeValidacion) {
        return res.status(400).json({ guardado: false });
      }
      next(err);
    }
  },

  listar(req, res, next) {
    try {
      res.status(200).json(listarVehiculos.ejecutar());
    } catch (err) {
      next(err);
    }
  },
});

module.exports = crearVehiculosController;
