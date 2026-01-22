# CotizApp - Guía de Configuración

## Configuración Inicial

### 1. Variables de Entorno - Backend

Crear archivo `.env` en `/backend`:

```
PORT=5000
DB_PATH=./database/cotizaciones.db
NODE_ENV=development
UPLOAD_DIR=./uploads
```

### 2. Configuración de Servidor - Frontend

El frontend ya está configurado para hacer proxy a `http://localhost:5000` en desarrollo.

Para producción, actualizar `vite.config.js` con la URL correcta.

### 3. Configuración API - Móvil

En `/mobile/services/api.js`, cambiar `API_BASE_URL` según sea necesario:

```javascript
const API_BASE_URL = 'http://tu-servidor:5000/api';
```

## Base de Datos

La base de datos SQLite se crea automáticamente en la primera ejecución.

Ubicación: `/backend/database/cotizaciones.db`

### Resetear Base de Datos

Eliminar el archivo `cotizaciones.db` y reiniciar el backend.

## Configuración de Empresa

1. Acceder a la página de Configuración en el frontend
2. Completar:
   - Nombre de la empresa
   - Número RNC/Cédula
   - Dirección
   - Teléfono
   - Email
   - Logo (archivo de imagen)

Estos datos aparecerán en todas las cotizaciones PDF generadas.

## Generación de Cotizaciones

### Flujo:
1. Crear cliente
2. Crear vehículo asociado al cliente
3. Crear cotización
4. Agregar items de servicio
5. El sistema calcula automáticamente:
   - Subtotal (suma de precios de items)
   - ITEBIS (18%)
   - Total
6. Descargar PDF o aprobar para facturación

### Cálculos de Items:
- **Precio de Cálculo**: Precio base del servicio
- **Precio Item**: Se divide automáticamente entre la cantidad
- **Precio Real**: Costo real del servicio
- **Mano de Obra**: Costo de labor
- **Ganancia**: Precio Real + Mano de Obra
- **Subtotal**: Precio Item * Cantidad

## Despliegue en Producción

### Backend - Usar PM2

```bash
npm install -g pm2
pm2 start server.js --name "cotizaciones-api"
pm2 startup
pm2 save
```

### Frontend - Build estático

```bash
npm run build
# Servir con nginx o un CDN
```

### Con Docker

```bash
docker-compose up -d
```

## Troubleshooting

### Puerto 5000 en uso
```bash
lsof -i :5000
kill -9 <PID>
```

### CORS Error
Verificar que el backend esté corriendo en `http://localhost:5000`

### Base de datos corrupta
Eliminar `cotizaciones.db` y reiniciar

### Expo no conecta
- Verificar conexión de red
- Estar en la misma red WiFi
- Actualizar Expo Go en el móvil

## Seguridad (Recomendaciones para Producción)

- [ ] Añadir autenticación y JWT
- [ ] Validar y sanitizar todas las entradas
- [ ] Usar HTTPS
- [ ] Rate limiting en API
- [ ] Backup automático de base de datos
- [ ] Variables de entorno seguras
- [ ] CORS restrictivo
- [ ] Validación de tipos

---

**Versión**: 1.0.0
