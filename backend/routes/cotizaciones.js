const express = require('express');
const cotizacionController = require('../controllers/cotizacionController');

const router = express.Router();

router.get('/', cotizacionController.obtenerCotizaciones);
router.get('/:id', cotizacionController.obtenerCotizacionPorId);
router.post('/', cotizacionController.crearCotizacion);
router.put('/:id', cotizacionController.actualizarCotizacion);
router.delete('/:id', cotizacionController.eliminarCotizacion);
router.put('/:id/estado', cotizacionController.actualizarEstadoCotizacion);
router.post('/:cotizacion_id/items', cotizacionController.agregarItem);
router.put('/items/:item_id', cotizacionController.actualizarItem);
router.delete('/items/:item_id', cotizacionController.eliminarItem);
router.get('/:id/pdf', cotizacionController.generarPDFCotizacion);

module.exports = router;
