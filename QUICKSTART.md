# 🚀 CotizApp - Sistema de Cotizaciones y Facturas

Bienvenido a **CotizApp**, la solución completa para gestionar cotizaciones y facturas de servicios automotrices.

## ⚡ Inicio Rápido

### Opción 1: Script Automático

**Linux/Mac:**
```bash
chmod +x init.sh
./init.sh
```

**Windows:**
```bash
init.bat
```

### Opción 2: Manual

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev

# Terminal 3 - Móvil (Opcional)
cd mobile
npm install
npm start
```

## 📱 Acceso

- **Web**: http://localhost:3000
- **API**: http://localhost:5000
- **Móvil**: Escanea código QR en Expo

## 🎯 Características Principales

✅ **Gestión de Clientes**
- Registro con nombre, celular, correo
- Vinculación con vehículos

✅ **Gestión de Vehículos**
- Datos: marca, modelo, año, VIN, placa
- Asociados a cada cliente

✅ **Cotizaciones Completas**
- Múltiples items por cotización
- Cálculos automáticos
- Estados: Pendiente, Aprobada

✅ **Cálculos Avanzados**
- Precio real + mano de obra
- Subtotal automático
- ITEBIS (18%)
- Total final

✅ **Empresa Configurable**
- Logo personalizado
- Datos en PDFs
- Aparece en cotizaciones

✅ **Generación de PDFs**
- Diseño profesional
- Datos de empresa incluidos
- Listo para imprimir

✅ **Multiplataforma**
- Aplicación Web (React)
- Aplicación Móvil (React Native)
- APIs robustas

## 📁 Estructura

```
📦 cotizaciones
 ├── 🔧 backend/       → Node.js + Express + SQLite
 ├── 💻 frontend/      → React + Vite + Tailwind
 ├── 📱 mobile/        → React Native + Expo
 ├── 📚 docs/          → Documentación
 └── 📋 scripts/       → Utilidades
```

## 🗄️ Base de Datos

Utiliza **SQLite** con estas tablas principales:
- `clientes` - Información de clientes
- `vehiculos` - Datos de vehículos
- `cotizaciones` - Cotizaciones creadas
- `items_cotizacion` - Items de cada cotización
- `empresa` - Datos y logo de empresa
- `configuracion` - Ajustes del sistema

## 📖 Documentación

- [README.md](./README.md) - Descripción general
- [SETUP.md](./SETUP.md) - Configuración
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Guía para desarrolladores
- [SCRIPTS.md](./SCRIPTS.md) - Scripts disponibles
- [API.yaml](./API.yaml) - Especificación OpenAPI

## 🔌 Endpoints Principales

### Clientes
```
GET    /api/clientes
POST   /api/clientes
PUT    /api/clientes/:id
DELETE /api/clientes/:id
```

### Vehículos
```
GET    /api/vehiculos
POST   /api/vehiculos
GET    /api/vehiculos/cliente/:cliente_id
```

### Cotizaciones
```
GET    /api/cotizaciones
POST   /api/cotizaciones
GET    /api/cotizaciones/:id
PUT    /api/cotizaciones/:id/estado
POST   /api/cotizaciones/:id/items
GET    /api/cotizaciones/:id/pdf
```

### Empresa
```
GET    /api/empresa
PUT    /api/empresa
```

## 🛠️ Tecnologías

| Backend | Frontend | Móvil |
|---------|----------|-------|
| Node.js | React 18 | React Native |
| Express | Vite | Expo |
| SQLite3 | Tailwind CSS | React Navigation |
| PDFKit | Axios | Axios |

## 📋 Checklist de Implementación

- ✅ Backend con API REST completa
- ✅ Base de datos SQLite con relaciones
- ✅ Frontend web responsivo
- ✅ Aplicación móvil base
- ✅ Generación de PDFs
- ✅ Cálculos automáticos
- ✅ Configuración de empresa
- ⏳ Autenticación (próximo)
- ⏳ Facturas (próximo)
- ⏳ Reportes (próximo)

## 🚀 Próximas Características

- Generación de facturas desde cotizaciones
- Sistema de autenticación
- Reportes y estadísticas
- Sincronización en tiempo real
- Múltiples impuestos
- Historial de cambios
- Backup automático
- Tema oscuro

## 🆘 Solución de Problemas

### Puerto en uso
```bash
lsof -i :5000
kill -9 <PID>
```

### Base de datos corrupta
```bash
rm backend/database/cotizaciones.db
```

### Limpiar instalaciones
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📞 Soporte

Para preguntas o reportar problemas, consulta la documentación o contacta al equipo de desarrollo.

## 📄 Licencia

Uso privado. Todos los derechos reservados.

---

**Versión**: 1.0.0 | **Última actualización**: Enero 2026

¡Gracias por usar CotizApp! 🎉
