#!/bin/bash

# Script de configuración para Supabase y Vercel

echo "🚀 Configuración de CotizApp para Supabase y Vercel"
echo "=================================================="
echo ""

# Verificar si está en el directorio correcto
if [ ! -f "package.json" ]; then
  echo "❌ Error: Ejecuta este script desde la raíz del proyecto"
  exit 1
fi

# Crear archivo .env en backend si no existe
if [ ! -f "backend/.env" ]; then
  echo "📝 Creando backend/.env..."
  cp backend/.env.example backend/.env
  echo "✅ backend/.env creado"
else
  echo "ℹ️ backend/.env ya existe"
fi

# Crear archivo .env en frontend si no existe
if [ ! -f "frontend/.env" ]; then
  echo "📝 Creando frontend/.env..."
  cp frontend/.env.example frontend/.env
  echo "✅ frontend/.env creado"
else
  echo "ℹ️ frontend/.env ya existe"
fi

echo ""
echo "📋 Edita los siguientes archivos con tus credenciales:"
echo ""
echo "1️⃣  Backend:"
echo "    • backend/.env"
echo "    → Agrega SUPABASE_URL y SUPABASE_KEY"
echo ""
echo "2️⃣  Frontend:"
echo "    • frontend/.env"
echo "    → Agrega VITE_API_URL"
echo ""
echo "3️⃣  Documentación:"
echo "    • DEPLOYMENT.md - Guía completa de deployment"
echo ""
echo "✨ Próximos pasos:"
echo "   1. Lee DEPLOYMENT.md para los pasos detallados"
echo "   2. Crea un proyecto en Supabase"
echo "   3. Ejecuta la migración SQL"
echo "   4. Agrega credenciales a los .env"
echo "   5. Deploy en Vercel y Railway/Render"
echo ""
