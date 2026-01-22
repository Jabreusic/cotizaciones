# 🚀 Guía de Deployment - Supabase & Vercel

## Prerequisitos

- Cuenta en [Supabase](https://supabase.com)
- Cuenta en [Vercel](https://vercel.com)
- Git y GitHub configurado

---

## 📊 PASO 1: Configurar Supabase

### 1.1 Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Click en "New Project"
3. Completa los datos:
   - **Project Name**: `cotizaciones`
   - **Database Password**: Genera una contraseña fuerte
   - **Region**: Selecciona la más cercana (ej: South America - São Paulo)
4. Click "Create new project"
5. Espera a que se inicialice (2-3 minutos)

### 1.2 Ejecutar Migración SQL

1. En Supabase, ve a **SQL Editor** → **New Query**
2. Copia el contenido de `/backend/database/migration.sql`
3. Pega en el editor y click **Run**
4. Verifica que todas las tablas se crearon

### 1.3 Obtener Credenciales

1. Ve a **Settings** → **API**
2. Copia:
   - **Project URL** → `SUPABASE_URL`
   - **anon public** → `SUPABASE_KEY`

---

## 🌐 PASO 2: Preparar Backend para Vercel/Railway/Render

### Opción A: Desplegar en Vercel (Serverless Functions)

1. Instala Vercel CLI:
```bash
npm install -g vercel
```

2. Configura el backend como serverless:
```bash
cd backend
vercel
```

3. Selecciona el framework: **Other**
4. Vercel generará automáticamente `vercel.json`

5. Agrega variables de entorno:
```bash
vercel env add SUPABASE_URL
vercel env add SUPABASE_KEY
vercel env add NODE_ENV production
```

### Opción B: Desplegar en Railway.app

1. Ve a [railway.app](https://railway.app)
2. Click **New Project** → **Deploy from GitHub**
3. Selecciona tu repositorio
4. Agrega variables de entorno:
   - `SUPABASE_URL`
   - `SUPABASE_KEY`
   - `PORT=5000`
   - `NODE_ENV=production`

### Opción C: Desplegar en Render.com

1. Ve a [render.com](https://render.com)
2. Click **New** → **Web Service**
3. Conecta tu repositorio de GitHub
4. Configuración:
   - **Name**: `cotizaciones-api`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Agrega variables de entorno

---

## 🎨 PASO 3: Desplegar Frontend en Vercel

### 3.1 Push a GitHub

```bash
git add .
git commit -m "Preparado para Supabase y Vercel"
git push origin main
```

### 3.2 Deploy en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Click **Add New** → **Project**
3. Importa tu repositorio de GitHub
4. Configuración:
   - **Framework**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3.3 Variables de Entorno

1. En Vercel, ve a **Settings** → **Environment Variables**
2. Agrega:
   ```
   VITE_API_URL=https://tu-api-backend.vercel.app/api
   ```
   (o reemplaza con tu URL de Railway/Render)

3. Click **Deploy**

---

## ✅ PASO 4: Verificar Deployment

### Test del Backend

```bash
curl https://tu-api-backend.vercel.app/api/
```

Debe devolver JSON con los endpoints.

### Test del Frontend

1. Visita `https://tu-frontend.vercel.app`
2. Verifica que cargue sin errores
3. Intenta crear un cliente
4. Intenta crear una cotización

---

## 🔄 Variables de Entorno Recomendadas

### Backend (.env en Vercel/Railway/Render)

```env
NODE_ENV=production
PORT=5000
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJ...
```

### Frontend (.env en Vercel)

```env
VITE_API_URL=https://tu-api-backend.vercel.app/api
```

---

## 🐛 Troubleshooting

### Error: "Cannot connect to Supabase"
- Verifica que `SUPABASE_URL` y `SUPABASE_KEY` sean correctas
- Revisa que Supabase esté disponible (status.supabase.com)
- Verifica que Row Level Security no bloquee las queries

### Error: "CORS error"
- En Vercel, agrega el frontend URL a CORS en backend
- En Supabase, habilita CORS para tu dominio

### Error: "404 on Frontend"
- Verifica que `VITE_API_URL` apunte a la URL correcta del backend
- Rebuild el frontend después de cambiar variables de entorno

---

## 📱 Dominos Personalizados (Opcional)

### Frontend en Vercel
1. Ve a **Settings** → **Domains**
2. Agrega tu dominio
3. Configura DNS records según las instrucciones

### Backend en Railway/Render
1. En Railway/Render, ve a settings
2. Agrega tu dominio personalizado
3. Configura DNS

---

## 🔒 Consideraciones de Seguridad

1. **Nunca** commits `.env` con valores reales
2. Usa `.env.example` para documentar variables requeridas
3. En Supabase, revisa Row Level Security (RLS) para producción
4. En Vercel, usa "Automatic Deployments" solo de `main`
5. Implementa autenticación (JWT) antes de ir a producción

---

## 📚 Recursos Útiles

- [Supabase Docs](https://supabase.com/docs)
- [Vercel Deployment Docs](https://vercel.com/docs/deployment)
- [Railway Docs](https://docs.railway.app)
- [Render Docs](https://render.com/docs)
