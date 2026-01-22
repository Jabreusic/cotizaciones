# Casos de Uso y Ejemplos

## 1. Crear un Cliente Nuevo

### Frontend
```javascript
// Llenar el formulario en /clientes
- Nombre: Juan García
- Celular: +1-809-555-0123
- Correo: juan@example.com

// Clic en "Nuevo Cliente"
// El cliente aparece en la lista
```

### API
```bash
curl -X POST http://localhost:5000/api/clientes \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan García",
    "celular": "+1-809-555-0123",
    "correo": "juan@example.com"
  }'

# Response
{
  "id": 1,
  "nombre": "Juan García",
  "celular": "+1-809-555-0123",
  "correo": "juan@example.com"
}
```

## 2. Crear Vehículo

### Datos del Cliente #1 - Juan García
```
Marca:  Toyota
Modelo: Corolla
Año:    2020
VIN:    JTEGG4C40K5038842
Placa:  ABC-123
```

### API
```bash
curl -X POST http://localhost:5000/api/vehiculos \
  -H "Content-Type: application/json" \
  -d '{
    "cliente_id": 1,
    "marca": "Toyota",
    "modelo": "Corolla",
    "anio": 2020,
    "vin": "JTEGG4C40K5038842",
    "placa": "ABC-123"
  }'
```

## 3. Crear Cotización

### Nueva Cotización para Cliente #1, Vehículo #1

```
Número: COT-20260122-12345 (generado automáticamente)
Estado: pendiente
Garantía: 30 días
```

### API
```bash
curl -X POST http://localhost:5000/api/cotizaciones \
  -H "Content-Type: application/json" \
  -d '{
    "cliente_id": 1,
    "vehiculo_id": 1,
    "observaciones": "Servicio completo de mantenimiento",
    "items": []
  }'
```

## 4. Agregar Items a la Cotización

### Item 1: Cambio de Aceite
```
Descripción: Cambio de aceite y filtro
Cantidad: 1
Precio Cálculo: 1,500
Precio Real: 500
Mano de Obra: 200
Ganancia: 700
Subtotal Item: 1,500 ÷ 1 = 1,500
```

### Item 2: Revisión de Frenos
```
Descripción: Revisión y ajuste de frenos
Cantidad: 2
Precio Cálculo: 800
Precio Real: 300
Mano de Obra: 150
Ganancia: 450
Subtotal Item: 800 ÷ 2 = 400 c/u = 800 total
```

### API - Agregar Item
```bash
curl -X POST http://localhost:5000/api/cotizaciones/1/items \
  -H "Content-Type: application/json" \
  -d '{
    "descripcion": "Cambio de aceite y filtro",
    "cantidad": 1,
    "precio_calculo": 1500,
    "precio_real": 500,
    "mano_obra": 200,
    "ganancia": 700
  }'

# Response incluye totales actualizados
{
  "id": 1,
  "subtotal": 1500,
  "itebis": 270,      // 1500 * 18%
  "total": 1770
}
```

## 5. Cálculos Automáticos

### Cotización Completa
```
ITEM 1: Cambio de aceite
  - Precio Item: 1,500

ITEM 2: Revisión de frenos (x2)
  - Precio Item: 400 c/u
  - Subtotal: 800

SUBTOTAL:     2,300
ITEBIS (18%): 414
─────────────────────
TOTAL:        2,714
```

### Fórmulas Aplicadas
```
Subtotal Item = Precio Cálculo / Cantidad
Subtotal = SUM(Subtotal Item)
ITEBIS = Subtotal * 18%
Total = Subtotal + ITEBIS
```

## 6. Descargar PDF

### Acción
```
1. Ir a /cotizaciones
2. Buscar cotización COT-20260122-12345
3. Clic en icono "Descargar PDF"
4. Se genera PDF con:
   - Logo de empresa
   - Datos de cliente
   - Datos de vehículo
   - Detalle de items
   - Cálculos finales
   - Garantía de 30 días
```

### PDF Incluye
```
═════════════════════════════════════════
        MI EMPRESA AUTOMOTRIZ
        RNC: 123456789
        Calle Principal #123
        Teléfono: 809-555-0100
═════════════════════════════════════════

COTIZACIÓN #COT-20260122-12345

Cliente: Juan García
Celular: +1-809-555-0123
Correo: juan@example.com

Vehículo:
  Marca: Toyota | Modelo: Corolla
  Año: 2020 | Placa: ABC-123 | VIN: JTEGG4C40K5038842

DETALLES DE SERVICIOS:
───────────────────────────────────────
Descripción          | Cantidad | Precio
───────────────────────────────────────
Cambio aceite/filtro |    1     | $1,500
Revisión de frenos   |    2     | $400 c/u
───────────────────────────────────────

SUBTOTAL:       $2,300
ITEBIS (18%):   $414
─────────────────────────
TOTAL:          $2,714

Garantía: 30 días
Fecha: 22/01/2026
Estado: Pendiente
═════════════════════════════════════════
```

## 7. Aprobar Cotización

### Acción
```
1. Ir a /cotizaciones
2. Clic en icono "Aprobar" (✓)
3. Estado cambia a "Aprobada"
4. Se registra fecha de aprobación
```

### API
```bash
curl -X PUT http://localhost:5000/api/cotizaciones/1/estado \
  -H "Content-Type: application/json" \
  -d '{
    "estado": "aprobada"
  }'
```

## 8. Configurar Empresa

### Datos a Ingresar
```
Nombre:    MI EMPRESA AUTOMOTRIZ
RNC:       123456789
Dirección: Calle Principal #123
Teléfono:  809-555-0100
Email:     info@miempresa.com
Logo:      (subir archivo PNG/JPG)
```

### Resultado
El logo y datos aparecerán en:
- Todas las cotizaciones
- Todos los PDFs
- Página de configuración

## 9. Ver Estadísticas del Dashboard

```
Dashboard muestra:
- 12 Cotizaciones Pendientes
- 45 Clientes Registrados
- $12,500 en Ingresos Totales
```

## 10. Sincronizar en Móvil

### Aplicación Móvil
```
1. Abrir app en Expo
2. Ir a sección "Clientes"
3. Ver lista de clientes
4. Agregar nuevo cliente desde móvil
5. Los datos se sincronizan con backend
6. Ver en web automáticamente
```

---

## Flujo Completo de Ejemplo

```
1. CREAR CLIENTE
   ↓
2. CREAR VEHÍCULO
   ↓
3. CREAR COTIZACIÓN
   ↓
4. AGREGAR ITEMS
   ↓
5. REVISAR CÁLCULOS
   ↓
6. DESCARGAR PDF
   ↓
7. APROBAR COTIZACIÓN
   ↓
8. (Próximo: Generar Factura)
```

## Variables de Entorno

### .env - Backend
```
PORT=5000
DB_PATH=./database/cotizaciones.db
NODE_ENV=development
UPLOAD_DIR=./uploads
```

### vite.config.js - Frontend
```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true
    }
  }
}
```

### app.json - Móvil
```json
{
  "expo": {
    "name": "CotizApp",
    "slug": "cotizapp",
    "version": "1.0.0"
  }
}
```

---

**Versión**: 1.0.0 | Para más información, consulta la documentación.
