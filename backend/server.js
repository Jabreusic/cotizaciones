require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./database/db');

// Importar rutas
const clienteRoutes = require('./routes/clientes');
const vehiculoRoutes = require('./routes/vehiculos');
const cotizacionRoutes = require('./routes/cotizaciones');
const empresaRoutes = require('./routes/empresa');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    nombre: 'CotizApp API',
    version: '1.0.0',
    mensaje: 'Bienvenido a CotizApp - Sistema de Cotizaciones y Facturas',
    estado: 'Funcionando correctamente',
    endpoints: {
      clientes: '/api/clientes',
      vehiculos: '/api/vehiculos',
      cotizaciones: '/api/cotizaciones',
      empresa: '/api/empresa',
      health: '/api/health'
    },
    documentacion: 'Ver API.yaml para documentación completa'
  });
});

// Rutas
app.use('/api/clientes', clienteRoutes);
app.use('/api/vehiculos', vehiculoRoutes);
app.use('/api/cotizaciones', cotizacionRoutes);
app.use('/api/empresa', empresaRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend funcionando correctamente' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});

module.exports = app;
