// Capa de enrutamiento (MVC): mapea rutas HTTP a métodos del controlador, obteniendo los casos de uso desde la factory.
const { Router } = require('express');
const usecaseFactory = require('../factories/usecaseFactory');
const crearVehiculosController = require('../controllers/vehiculosController');

const controller = crearVehiculosController(usecaseFactory);
const router = Router();

router.post('/vehiculos', controller.registrar);
router.get('/vehiculos', controller.listar);

module.exports = router;
