const express = require('express');
const multer = require('multer');
const empresaController = require('../controllers/empresaController');

const router = express.Router();

// Configuración de multer para subir archivos
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', empresaController.obtenerEmpresa);
router.put('/', upload.single('logo'), empresaController.actualizarEmpresa);
router.get('/logo', empresaController.obtenerLogo);

module.exports = router;
