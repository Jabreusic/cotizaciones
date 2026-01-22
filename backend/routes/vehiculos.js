const express = require('express');
const vehiculoController = require('../controllers/vehiculoController');

const router = express.Router();

router.get('/', vehiculoController.obtenerVehiculos);
router.get('/cliente/:cliente_id', vehiculoController.obtenerVehiculosPorCliente);
router.post('/', vehiculoController.crearVehiculo);
router.put('/:id', vehiculoController.actualizarVehiculo);
router.delete('/:id', vehiculoController.eliminarVehiculo);

module.exports = router;
