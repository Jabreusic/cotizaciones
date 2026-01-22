# 🚀 Quick Start: Supabase + Vercel

## 1️⃣ Crear Proyecto Supabase (5 min)

```bash
# Ve a supabase.com → New Project
# Project Name: cotizaciones
# Password: Genera una fuerte
# Region: Elige la más cercana
```

## 2️⃣ Ejecutar Migración SQL

- Copia el contenido de `backend/database/migration.sql`
- En Supabase → SQL Editor → New Query
- Pega y ejecuta

## 3️⃣ Obtener Credenciales

En Supabase → Settings → API:
- Copia **Project URL** → `SUPABASE_URL`
- Copia **anon public** → `SUPABASE_KEY`

## 4️⃣ Configurar Variables de Entorno

```bash
# Backend
echo "SUPABASE_URL=https://xxxxx.supabase.co" >> backend/.env
echo "SUPABASE_KEY=eyJ..." >> backend/.env

# Frontend
echo "VITE_API_URL=http://localhost:5000/api" >> frontend/.env
```

## 5️⃣ Desplegar Backend

### Opción A: Railway (Recomendado)
```bash
# Ve a railway.app → New Project → Deploy from GitHub
# Selecciona tu repositorio
# Root Directory: backend
# Start Command: npm start
# Agrega SUPABASE_URL y SUPABASE_KEY
```

### Opción B: Vercel
```bash
cd backend
vercel
# Agrega variables de entorno en Vercel Settings
```

### Opción C: Render
```bash
# Ve a render.com → New Web Service
# Conecta GitHub
# Root Directory: backend
# Agrega variables de entorno
```

## 6️⃣ Desplegar Frontend en Vercel

```bash
git push origin main

# Ve a vercel.com → Add New Project
# Importa tu repositorio
# Framework: Vite
# Root Directory: frontend
# Agrega VITE_API_URL (URL de tu backend)
# Deploy
```

## 7️⃣ Verificar

```bash
# Test backend
curl https://tu-api-backend.vercel.app/api/

# Visita frontend
https://tu-frontend.vercel.app
```

---

## 📝 Documentación Completa

Lee [DEPLOYMENT.md](./DEPLOYMENT.md) para detalles, troubleshooting y mejores prácticas.

---

## ⚡ Local Development (Sin Supabase)

```bash
# Backend con SQLite (default)
cd backend
npm start  # Puerto 5000

# Frontend
cd frontend
npm run dev  # Puerto 3000
```

¡Listo! La app funciona en http://localhost:3000

---

## 🎯 Checklist Final

- [ ] Proyecto creado en Supabase
- [ ] Migración SQL ejecutada
- [ ] Credenciales obtenidas
- [ ] Variables de entorno configuradas
- [ ] Backend desplegado (Railway/Render/Vercel)
- [ ] Frontend desplegado en Vercel
- [ ] CORS configurado correctamente
- [ ] Testing en producción exitoso
