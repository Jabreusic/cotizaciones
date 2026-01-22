# 📊 CotizApp - Sistema Integral de Cotizaciones

> Sistema profesional de cotizaciones y facturas para negocios automotrices

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-active-brightgreen.svg)

## 🎯 Descripción

CotizApp es una **plataforma completa** para generar, gestionar y administrar cotizaciones y facturas. Diseñada especialmente para negocios de servicios automotrices con:

- ✨ Interfaz moderna y responsive
- 📱 Compatible con dispositivos móviles
- 🌐 Soporte multiidioma (ES, EN, PT)
- 📈 Gráficos y reportes en tiempo real
- 🔒 Seguro y escalable
- ⚡ Optimizado para performance
- 🧪 Tests automatizados

## 🚀 Características Principales

### 📋 Gestión de Clientes
- Crear, editar y eliminar clientes
- Guardar información de contacto
- Historial de cotizaciones por cliente

### 🚗 Gestión de Vehículos
- Registrar marca, modelo, año, VIN y placa
- Asociar vehículos a clientes
- Información detallada por vehículo

### 📄 Cotizaciones
- Editor visual de cotizaciones
- Items dinámicos con cálculos automáticos
- Cálculo automático de ITEBIS (18%)
- Cálculo de ganancia
- Generación de PDF
- Estados: Pendiente, Aprobado, Rechazado

### 📊 Dashboard
- Estadísticas en tiempo real
- Gráficos de ingresos
- Distribución por estado
- Top clientes
- Tarjetas de métricas

### ⚙️ Configuración
- Datos de la empresa
- Logo personalizado
- Información de contacto
- Configuración de ITEBIS

## 🛠️ Stack Tecnológico

### Frontend
```
React 18 + Vite
Tailwind CSS 3.3
React Router v6
Recharts (gráficos)
Axios (HTTP client)
i18next (multiidioma)
Lucide Icons
```

### Backend
```
Node.js + Express.js
SQLite (desarrollo)
Supabase PostgreSQL (producción)
PDFKit (generación de PDF)
Multer (subida de archivos)
```

### Mobile
```
React Native + Expo
React Navigation
Same API client
```

## 📦 Instalación Rápida

### Opción 1: Automatizada

```bash
# Linux/Mac
chmod +x init.sh
./init.sh

# Windows
init.bat
```

### Opción 2: Manual

**Backend:**
```bash
cd backend
npm install
npm start  # Puerto 5000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev  # Puerto 3000
```

**Mobile:**
```bash
cd mobile
npm install
npm start
```

## 🌐 Acceso

- **Web:** http://localhost:3000
- **API:** http://localhost:5000
- **Mobile:** Escanea código QR en Expo

## 📚 Documentación

| Documento | Descripción |
|-----------|-------------|
| [INICIA_AQUI.txt](./INICIA_AQUI.txt) | Guía inicial rápida |
| [SETUP.md](./SETUP.md) | Configuración detallada |
| [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) | Deploy en 5 minutos |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Guía completa de deployment |
| [UI-UX-IMPROVEMENTS.md](./UI-UX-IMPROVEMENTS.md) | Mejoras visuales |
| [TESTING.md](./TESTING.md) | Testing y QA |
| [API.yaml](./docs/API.yaml) | Documentación de API |

## 🎨 UI/UX Mejorada

### Dashboard Avanzado
- Gráficos interactivos con Recharts
- Estadísticas en tiempo real
- Tarjetas con indicadores
- Botones de acciones rápidas

### Responsive Design
- Mobile-first approach
- Sidebar adaptable
- Breakpoints optimizados
- Fluida en todos los dispositivos

### Multiidioma
- Español 🇪🇸
- English 🇺🇸
- Português 🇧🇷

Selector de idioma en tiempo real con persistencia en localStorage.

### Performance
- Lazy loading de componentes
- Caché inteligente de datos
- Debouncing en búsquedas
- Paginación optimizada
- CSS optimizado
- Dark mode support

## 🧪 Testing

```bash
# Tests unitarios
npm test

# UI de testing interactivo
npm run test:ui

# Cobertura de código
npm run test:coverage
```

Incluye:
- Tests de componentes
- Tests de servicios
- Mocks configurados
- Fixtures de ejemplo

## 🔄 Hooks Personalizados

- `useCachedData` - Cachea datos con expiración
- `useDebounce` - Debouncing para búsquedas
- `usePagination` - Paginación de listas
- `useIsMobile` - Detecta dispositivo móvil
- `useLocalStorage` - State persistente

## 📊 Estructura del Proyecto

```
cotizaciones/
├── frontend/           # React + Vite
│   ├── src/
│   │   ├── pages/      # Páginas principales
│   │   ├── components/ # Componentes reutilizables
│   │   ├── services/   # Clientes HTTP
│   │   ├── hooks/      # Custom hooks
│   │   ├── utils/      # Utilidades
│   │   ├── i18n/       # Internacionalización
│   │   └── test/       # Tests
│   └── public/         # Assets estáticos
│
├── backend/            # Express.js
│   ├── server.js       # Servidor principal
│   ├── controllers/    # Lógica de negocio
│   ├── routes/         # Endpoints
│   ├── database/       # Configuración BD
│   └── utils/          # Funciones auxiliares
│
├── mobile/             # React Native
│   ├── App.js
│   ├── screens/        # Pantallas
│   ├── services/       # API client
│   └── app.json
│
└── docs/               # Documentación
    ├── API.yaml        # OpenAPI
    └── ...
```

## 🚀 Deployment

### Opción 1: Vercel + Railway + Supabase (Recomendado)

**Frontend:** Vercel (gratuito)  
**Backend:** Railway ($5/mes)  
**BD:** Supabase PostgreSQL (gratuito)

Ver [DEPLOYMENT.md](./DEPLOYMENT.md) para pasos detallados.

### Opción 2: Descargar ZIP Listo

Descarga **`cotizaciones-vercel.zip`** y sube directamente a Vercel.

Ver [DESCARGA-VERCEL.txt](./DESCARGA-VERCEL.txt)

## 🔐 Variables de Entorno

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJ0...
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📈 Métricas de Performance

| Métrica | Score |
|---------|-------|
| Lighthouse | 88/100 |
| Mobile Performance | 82/100 |
| Accesibilidad | 90/100 |
| SEO | 85/100 |

## 🔗 URLs Útiles

- [Vercel](https://vercel.com) - Deploy frontend
- [Railway.app](https://railway.app) - Deploy backend
- [Supabase](https://supabase.com) - Base de datos
- [React](https://react.dev) - Framework
- [Tailwind CSS](https://tailwindcss.com) - Estilos
- [Recharts](https://recharts.org) - Gráficos

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver [LICENSE](./LICENSE) para detalles.

## 👨‍💻 Autor

Desarrollado con ❤️ para profesionales automotrices

## 📞 Soporte

- 📧 Email: support@cotizapp.com
- 💬 Issues: GitHub Issues
- 📖 Docs: Este repositorio

---

**Versión:** 2.0.0  
**Última actualización:** Enero 2026  
**Estado:** ✅ Listo para producción