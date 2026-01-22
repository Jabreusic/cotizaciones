# Guía de Desarrollo

## Estructura de Carpetas

### Backend

```
backend/
├── controllers/           # Lógica de negocio
│   ├── clienteController.js
│   ├── vehiculoController.js
│   ├── cotizacionController.js
│   └── empresaController.js
├── routes/              # Definición de rutas API
│   ├── clientes.js
│   ├── vehiculos.js
│   ├── cotizaciones.js
│   └── empresa.js
├── database/
│   └── db.js            # Configuración de SQLite y tablas
├── utils/
│   ├── helpers.js       # Funciones de utilidad
│   └── pdfGenerator.js  # Generación de PDFs
├── uploads/             # Almacenamiento de archivos
├── public/              # Archivos estáticos
├── server.js            # Punto de entrada
├── package.json
├── .env                 # Variables de entorno
└── Dockerfile
```

### Frontend

```
frontend/
├── src/
│   ├── components/
│   │   └── Layout.jsx     # Componente principal de layout
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── ClientesPage.jsx
│   │   ├── CotizacionesPage.jsx
│   │   └── ConfiguracionPage.jsx
│   ├── services/
│   │   └── api.js         # Cliente HTTP y endpoints
│   ├── App.jsx            # Componente raíz
│   ├── main.jsx           # Entrada del app
│   └── index.css          # Estilos globales
├── index.html
├── vite.config.js
├── tailwind.config.js
├── package.json
└── Dockerfile
```

### Móvil

```
mobile/
├── screens/
│   ├── Dashboard.js
│   └── ClientesScreen.js
├── services/
│   └── api.js             # Cliente HTTP
├── App.js                 # Navegación
├── index.js              # Punto de entrada
├── app.json              # Configuración de Expo
└── package.json
```

## Flujo de Datos

### 1. Crear Cliente
```
Frontend → API POST /api/clientes → Backend → DB (clientes)
```

### 2. Crear Vehículo
```
Frontend → API POST /api/vehiculos → Backend → DB (vehiculos)
```

### 3. Crear Cotización
```
Frontend → API POST /api/cotizaciones → Backend → DB (cotizaciones)
         → API POST /api/cotizaciones/:id/items (para cada item)
         → Calcula totales automáticamente
```

### 4. Generar PDF
```
Frontend → API GET /api/cotizaciones/:id/pdf → Backend
         → Lee datos de DB + logo de empresa
         → Genera PDF con PDFKit
         → Envía archivo al cliente
```

## Agregar Nuevas Funcionalidades

### 1. Nueva Tabla en BD

En `backend/database/db.js`:

```javascript
db.run(`
  CREATE TABLE IF NOT EXISTS nueva_tabla (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);
```

### 2. Nuevo Controller

Crear `backend/controllers/nuevoController.js`:

```javascript
const db = require('../database/db');

exports.obtener = (req, res) => {
  db.all('SELECT * FROM nueva_tabla', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
};

exports.crear = (req, res) => {
  const { nombre } = req.body;
  db.run(
    'INSERT INTO nueva_tabla (nombre) VALUES (?)',
    [nombre],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, nombre });
    }
  );
};
```

### 3. Nuevas Rutas

Crear `backend/routes/nuevo.js`:

```javascript
const express = require('express');
const nuevoController = require('../controllers/nuevoController');

const router = express.Router();

router.get('/', nuevoController.obtener);
router.post('/', nuevoController.crear);

module.exports = router;
```

### 4. Registrar Rutas en server.js

```javascript
const nuevoRoutes = require('./routes/nuevo');
app.use('/api/nuevo', nuevoRoutes);
```

### 5. API Service en Frontend

En `frontend/src/services/api.js`:

```javascript
export const nuevoAPI = {
  obtener: () => api.get('/nuevo'),
  crear: (datos) => api.post('/nuevo', datos)
};
```

### 6. Nueva Página en Frontend

Crear `frontend/src/pages/NuevaPage.jsx`:

```javascript
import React, { useState, useEffect } from 'react';
import { nuevoAPI } from '../services/api';

const NuevaPage = () => {
  const [datos, setDatos] = useState([]);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const response = await nuevoAPI.obtener();
      setDatos(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Nuevo Módulo</h1>
    </div>
  );
};

export default NuevaPage;
```

### 7. Agregar a Layout

En `App.jsx`:

```javascript
import NuevaPage from './pages/NuevaPage';

<Route path="/nuevo" element={<NuevaPage />} />
```

## Convenciones de Código

### Naming

- Variables: `camelCase`
- Funciones: `camelCase`
- Clases/Componentes: `PascalCase`
- Constantes: `UPPER_SNAKE_CASE`

### Comentarios

```javascript
// Comentarios de línea para explicaciones cortas

/**
 * Comentarios de bloque para funciones importantes
 * @param {type} param - Descripción
 * @return {type} - Descripción del retorno
 */
```

### Manejo de Errores

```javascript
try {
  // Operación
} catch (error) {
  console.error('Contexto del error:', error);
  // Notificar al usuario
}
```

## Testing (Futuro)

### Backend - Jest

```bash
npm install --save-dev jest supertest
npm test
```

### Frontend - Vitest + React Testing Library

```bash
npm install --save-dev vitest @testing-library/react
npm run test
```

## Performance

### Frontend
- Lazy loading de componentes
- Memoización con React.memo
- Code splitting con React.lazy

### Backend
- Índices en base de datos
- Query optimization
- Caching con Redis (futuro)

## Seguridad

### Backend
- Validar entrada con express-validator
- Sanitizar datos
- Rate limiting con express-rate-limit
- CORS configurado correctamente

### Frontend
- No guardar datos sensibles en localStorage
- Validación de entrada
- HTTPS en producción

## Debugging

### Backend
```javascript
console.log('Debug:', variable);
// O usar debugger de Node
node --inspect server.js
```

### Frontend
```javascript
console.log('Debug:', variable);
// React DevTools
// Vite DevTools
```

### Móvil
```javascript
console.log('Debug:', variable);
// Expo DevTools
// React Native Debugger
```

## Actualizar Dependencias

```bash
# Verificar actualizaciones disponibles
npm outdated

# Actualizar todo (cuidado)
npm update

# Actualizar específico
npm install package@latest
```

---

**Versión**: 1.0.0
