# 👋 Bienvenida - CotizApp v1.0.0

## 🎯 ¿Qué es CotizApp?

**CotizApp** es un sistema completo de gestión de cotizaciones y facturas para servicios automotrices.

### En Pocas Palabras:
```
Clientes + Vehículos + Cotizaciones + PDFs + Cálculos Automáticos
```

---

## 🚀 Comienza Aquí en 3 Pasos

### Paso 1: Instala (2 minutos)
```bash
# Linux/Mac
chmod +x init.sh && ./init.sh

# Windows
init.bat

# O manualmente
cd backend && npm install && npm run dev
# En otra terminal
cd frontend && npm install && npm run dev
```

### Paso 2: Accede
```
Web:  http://localhost:3000
API:  http://localhost:5000
```

### Paso 3: Crea tu primera cotización
1. Ve a Configuración → Agrega datos de empresa
2. Ve a Clientes → Crea un cliente nuevo
3. Agrega un vehículo para ese cliente
4. Crea una cotización
5. Descarga el PDF

¡Listo! 🎉

---

## 📱 Funciona en Tres Plataformas

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────┐
│  💻 COMPUTADORA │    │  📱 TABLET/MÓVIL │    │  🌐 NUBE    │
│   React + Vite │    │  React Native    │    │  APIs REST  │
│  Tailwind CSS   │    │  Expo            │    │  SQLite     │
└─────────────────┘    └──────────────────┘    └─────────────┘
      ↓                       ↓                       ↓
   3000                   Expo App               5000
```

---

## ✨ Características Principales

### 👥 Gestión de Clientes
- Agregar clientes con nombre, celular, correo
- Ver lista de clientes
- Editar y eliminar clientes

### 🚗 Gestión de Vehículos
- Vincular vehículos a clientes
- Datos: marca, modelo, año, VIN, placa
- Historial de vehículos por cliente

### 📋 Cotizaciones Completas
- Crear cotizaciones para cada cliente+vehículo
- Agregar múltiples items de servicio
- El sistema calcula automáticamente:
  - Subtotal
  - ITEBIS (18%)
  - Total
  - Ganancia

### 🖨️ PDFs Profesionales
- Descarga cotización en PDF
- Incluye logo de empresa
- Datos de cliente y vehículo
- Detalle de servicios
- Listo para imprimir

### 🏢 Configuración de Empresa
- Nombre, teléfono, dirección
- Subir logo personalizado
- Los datos aparecen en todos los PDFs

### 📊 Dashboard
- Ver estadísticas
- Cotizaciones pendientes
- Total de clientes
- Ingresos

---

## 🏗️ Arquitectura

### Frontend (Web + Móvil)
```
┌─────────────────────────────────────┐
│        Aplicación Web               │
│  React + Vite + Tailwind CSS        │
│  URL: http://localhost:3000         │
└──────────────┬──────────────────────┘
               │
               ├─→ Dashboard
               ├─→ Clientes
               ├─→ Cotizaciones
               └─→ Configuración
```

### Backend (API + Base de Datos)
```
┌──────────────────────────────────────┐
│     Node.js + Express API            │
│     URL: http://localhost:5000       │
├──────────────────────────────────────┤
│  Controllers (Lógica de Negocio)     │
│  - Clientes                          │
│  - Vehículos                         │
│  - Cotizaciones                      │
│  - Empresa                           │
├──────────────────────────────────────┤
│  SQLite Database                     │
│  - Tablas relacionales               │
│  - 6 tablas + índices                │
└──────────────────────────────────────┘
```

### Aplicación Móvil
```
┌─────────────────────────────────────┐
│    React Native + Expo              │
│    Acceso desde móvil               │
└──────────────────────────────────────┘
```

---

## 📚 Documentación Disponible

| Documento | Contenido | Tiempo |
|-----------|----------|--------|
| **QUICKSTART.md** | Inicio rápido | 5 min |
| **EXAMPLES.md** | Cómo usar | 10 min |
| **README.md** | Descripción completa | 15 min |
| **API.yaml** | Endpoints técnicos | 20 min |
| **DEVELOPMENT.md** | Para desarrolladores | 30 min |
| **SETUP.md** | Configuración avanzada | 15 min |

👉 **Comienza con:** [QUICKSTART.md](./QUICKSTART.md)

---

## 💾 Base de Datos

Usa **SQLite** (sin necesidad de servidor externo):

```
📊 Tablas:
├── empresa (datos de la empresa + logo)
├── clientes (nombre, celular, correo)
├── vehiculos (marca, modelo, año, VIN, placa)
├── cotizaciones (número, estado, totales)
├── items_cotizacion (servicios dentro de cotizaciones)
└── configuracion (ITEBIS, garantía)
```

---

## 🧮 Cálculos Automáticos

El sistema calcula todo automáticamente:

```
Ejemplo de Cotización:
─────────────────────────────

Item 1: Cambio de aceite
  Cantidad: 1
  Precio: $1,500
  Subtotal: $1,500

Item 2: Revisión de frenos
  Cantidad: 2
  Precio: $400 c/u
  Subtotal: $800

─────────────────────────────
Subtotal:        $2,300
ITEBIS (18%):     $414
─────────────────────────────
TOTAL:          $2,714
```

---

## 🔌 Endpoints API

```
Clientes:
  GET    /api/clientes
  POST   /api/clientes
  PUT    /api/clientes/:id
  DELETE /api/clientes/:id

Vehículos:
  GET    /api/vehiculos
  POST   /api/vehiculos
  GET    /api/vehiculos/cliente/:id

Cotizaciones:
  GET    /api/cotizaciones
  POST   /api/cotizaciones
  GET    /api/cotizaciones/:id
  PUT    /api/cotizaciones/:id/estado
  POST   /api/cotizaciones/:id/items
  GET    /api/cotizaciones/:id/pdf

Empresa:
  GET    /api/empresa
  PUT    /api/empresa
```

Todos documentados en [API.yaml](./API.yaml)

---

## 🛠️ Tecnologías Usadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **SQLite3** - Base de datos
- **PDFKit** - Generación de PDFs

### Frontend
- **React 18** - Librería UI
- **Vite** - Build tool rápido
- **Tailwind CSS** - Estilos
- **Axios** - Cliente HTTP

### Móvil
- **React Native** - Framework móvil
- **Expo** - Plataforma de deployment

---

## 📁 Archivos Creados

```
✅ 47 Archivos
✅ 3,500+ Líneas de Código
✅ 2,000+ Líneas de Documentación
✅ 20+ Endpoints API
✅ 6 Tablas de Base de Datos
✅ 4 Controladores
✅ 4 Páginas
✅ 2 Apps Móviles
```

---

## 🎓 Cómo Aprender

### Paso 1: Leer
1. [QUICKSTART.md](./QUICKSTART.md) - Instalación rápida
2. [EXAMPLES.md](./EXAMPLES.md) - Casos de uso
3. [README.md](./README.md) - Descripción general

### Paso 2: Usar
1. Instala con init.sh o init.bat
2. Crea tu primera cotización
3. Descarga el PDF
4. Explora todas las funciones

### Paso 3: Personalizar
1. Agrega tu logo
2. Configura datos de empresa
3. Crea tus propias cotizaciones

### Paso 4: Desarrollar (Opcional)
1. Lee [DEVELOPMENT.md](./DEVELOPMENT.md)
2. Modifica código
3. Agrega nuevas funciones

---

## ⚡ Comandos Útiles

### Backend
```bash
cd backend
npm install      # Instalar dependencias
npm run dev      # Iniciar servidor
```

### Frontend
```bash
cd frontend
npm install      # Instalar dependencias
npm run dev      # Iniciar servidor
npm run build    # Compilar para producción
```

### Móvil
```bash
cd mobile
npm install      # Instalar dependencias
npm start        # Iniciar Expo
```

---

## 🚨 Solución Rápida de Problemas

### "Puerto 5000 en uso"
```bash
lsof -i :5000
kill -9 <PID>
```

### "Base de datos corrupta"
```bash
rm backend/database/cotizaciones.db
```

### "Problemas de conexión"
- Asegúrate de que backend está en http://localhost:5000
- Asegúrate de que frontend está en http://localhost:3000

### Más help
Ver [SETUP.md](./SETUP.md) - Sección Troubleshooting

---

## 📞 ¿Necesitas Ayuda?

| Pregunta | Documento |
|----------|----------|
| ¿Cómo instalo? | [QUICKSTART.md](./QUICKSTART.md) |
| ¿Cómo uso? | [EXAMPLES.md](./EXAMPLES.md) |
| ¿Cómo configuro? | [SETUP.md](./SETUP.md) |
| ¿Cómo desarrollo? | [DEVELOPMENT.md](./DEVELOPMENT.md) |
| ¿Cuáles son los endpoints? | [API.yaml](./API.yaml) |
| ¿Qué archivos existen? | [INDEX.md](./INDEX.md) |

---

## ✅ Checklist de Inicio

- [ ] Descargué/cloneé el proyecto
- [ ] Ejecuté init.sh o init.bat
- [ ] Backend está en http://localhost:5000
- [ ] Frontend está en http://localhost:3000
- [ ] Accedí a la web
- [ ] Creé un cliente
- [ ] Creé una cotización
- [ ] Descargué un PDF

¡Si completaste todo → **FELICIDADES!** 🎉

---

## 🎯 Próximas Funciones (Roadmap)

```
v1.0.0 ✅ Cotizaciones básicas
v1.1.0 ⏳ Autenticación
v1.2.0 ⏳ Facturas
v1.3.0 ⏳ Reportes
v1.4.0 ⏳ Sincronización en tiempo real
```

---

## 📝 Licencia

Uso privado - Todos los derechos reservados

---

## 🎉 ¡Bienvenido a CotizApp!

**Versión:** 1.0.0  
**Estado:** Listo para Usar  
**Fecha:** Enero 2026

### Próximo paso:
👉 Lee [QUICKSTART.md](./QUICKSTART.md) o ejecuta `init.sh`

---

**¡Que disfrutes usando CotizApp!** 🚀
