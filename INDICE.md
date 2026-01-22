📋 ÍNDICE DE ARCHIVOS - COTIZAPP
═══════════════════════════════════════════════════════════════════════════════

🎯 PARA EMPEZAR RÁPIDO
─────────────────────────────────────────────────────────────────────────────

1. ZIP-DESCARGA.txt
   → ¿Dónde descargar los ZIP?
   → ¿Cuál descargar?
   → Instrucciones visuales

2. DESCARGA-VERCEL.txt
   → Pasos para subir a Vercel
   → Configuración necesaria
   → Troubleshooting rápido

3. QUICK_DEPLOY.md
   → Deploy en 5 minutos
   → Comandos copy-paste listos
   → Checklist final

📚 DOCUMENTACIÓN COMPLETA
─────────────────────────────────────────────────────────────────────────────

• DEPLOYMENT.md
  → Guía completa y detallada
  → Paso a paso explicado
  → Solución de problemas
  → Mejores prácticas de seguridad

• README.md
  → Descripción general del proyecto
  → Características principales
  → Tecnologías usadas

• BIENVENIDA.md
  → Visión general de CotizApp
  → Cómo funciona el sistema
  → Casos de uso

• SETUP.md
  → Instalación local
  → Configuración inicial
  → Variables de entorno

• DEVELOPMENT.md
  → Guía para desarrolladores
  → Cómo contribuir
  → Estructura del proyecto

🚀 PARA VERCEL
─────────────────────────────────────────────────────────────────────────────

• cotizaciones-vercel.zip
  Contiene: Frontend + Backend + Mobile + Documentación
  Descargar y subir a Vercel en 5 minutos
  ⭐ RECOMENDADO

• cotizaciones-frontend-only.zip
  Contiene: Solo Frontend (React + Vite)
  Para quien ya tiene backend

• frontend/vercel.json
  Configuración automática para Vercel

• backend/database/migration.sql
  Script SQL para crear BD en Supabase

📱 DESARROLLO LOCAL
─────────────────────────────────────────────────────────────────────────────

• INICIA_AQUI.txt
  → Instrucciones de inicio
  → Setup local automático

• setup-deployment.sh
  Script para automatizar configuración

• backend/.env.example
  Template de variables para backend

• frontend/.env.example
  Template de variables para frontend

💾 ESTRUCTURA DE CARPETAS
─────────────────────────────────────────────────────────────────────────────

backend/
├── server.js                    ← Servidor Express
├── controllers/                 ← Lógica de negocio
├── routes/                      ← Endpoints API
├── database/
│   ├── db.js                   ← SQLite (desarrollo)
│   ├── supabase.js             ← Supabase (producción)
│   ├── adapter.js              ← Adaptador universal
│   └── migration.sql           ← Script PostgreSQL
├── utils/
│   ├── helpers.js              ← Funciones auxiliares
│   └── pdfGenerator.js         ← Generador PDF
└── package.json

frontend/
├── src/
│   ├── App.jsx                 ← Componente principal
│   ├── components/             ← Componentes reutilizables
│   ├── pages/                  ← Páginas de la app
│   ├── services/
│   │   └── api.js             ← Cliente HTTP
│   └── index.css              ← Tailwind CSS
├── public/                     ← Assets estáticos
├── vite.config.js             ← Config Vercel
└── package.json

mobile/
├── App.js                      ← App React Native
├── screens/                    ← Pantallas
├── services/
│   └── api.js                 ← Cliente HTTP
└── package.json

🔑 ARCHIVOS CLAVE
─────────────────────────────────────────────────────────────────────────────

✓ package.json (backend)
  → Dependencias: express, sqlite3, supabase, cors, multer, pdfkit

✓ package.json (frontend)
  → Dependencias: react, vite, tailwind, axios, react-router

✓ .env.example (backend & frontend)
  → Variables de entorno necesarias

✓ .gitignore
  → Archivos ignorados en Git

✓ vercel.json
  → Configuración de Vercel

🎯 FLUJO DE LECTURA RECOMENDADO
─────────────────────────────────────────────────────────────────────────────

Para desarrollo local:
1. INICIA_AQUI.txt
2. SETUP.md
3. DEVELOPMENT.md

Para Vercel:
1. ZIP-DESCARGA.txt
2. DESCARGA-VERCEL.txt
3. QUICK_DEPLOY.md

Para entender el proyecto:
1. BIENVENIDA.md
2. README.md
3. DEPLOYMENT.md

Para solución de problemas:
1. DEPLOYMENT.md (Troubleshooting section)
2. QUICK_DEPLOY.md (FAQ)
3. DEVELOPMENT.md

📞 SOPORTE RÁPIDO
─────────────────────────────────────────────────────────────────────────────

Error CORS:
→ Revisa VITE_API_URL en variables de Vercel

Error 500 en API:
→ Revisa credenciales Supabase (SUPABASE_URL, SUPABASE_KEY)

Frontend no carga:
→ Verifica que build.js se compiló
→ Revisa browser console (F12)

No conecta a backend:
→ Verifica que VITE_API_URL sea correcto
→ Verifica que backend esté corriendo
→ Revisa CORS en Express

═══════════════════════════════════════════════════════════════════════════════

💡 CONSEJO: Descargar "cotizaciones-vercel.zip" es el camino más directo 
           para llevar tu app a producción en 5 minutos.

═══════════════════════════════════════════════════════════════════════════════
