#!/bin/bash

# Script de inicialización rápida del proyecto CotizApp

echo "🚀 Inicializando CotizApp - Sistema de Cotizaciones y Facturas"
echo ""

# Backend
echo "📦 Instalando dependencias del Backend..."
cd backend
npm install
echo "✅ Backend listo"
echo ""

# Frontend
echo "📦 Instalando dependencias del Frontend..."
cd ../frontend
npm install
echo "✅ Frontend listo"
echo ""

# Mobile
echo "📦 Instalando dependencias de la Aplicación Móvil..."
cd ../mobile
npm install
echo "✅ Móvil listo"
echo ""

cd ..

echo "🎉 Instalación completada!"
echo ""
echo "Para iniciar el proyecto:"
echo ""
echo "Backend:   cd backend && npm run dev"
echo "Frontend:  cd frontend && npm run dev"
echo "Móvil:     cd mobile && npm start"
echo ""
echo "Acceso:"
echo "- Web:     http://localhost:3000"
echo "- API:     http://localhost:5000"
echo ""
