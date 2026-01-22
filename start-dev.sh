#!/bin/bash

# Script para iniciar servidor de prueba local
# Inicia Backend y Frontend simultáneamente

echo "╔═══════════════════════════════════════════════════════════════╗"
echo "║      🚀 INICIANDO SERVIDOR DE PRUEBA LOCAL 🚀               ║"
echo "║                                                               ║"
echo "║   Backend:  http://localhost:5000 (API)                      ║"
echo "║   Frontend: http://localhost:3000 (Web)                      ║"
echo "╚═══════════════════════════════════════════════════════════════╝"
echo ""

# Colores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar que estamos en la carpeta correcta
if [ ! -d "backend" ] || [ ! -d "frontend" ]; then
    echo "❌ Error: Ejecuta este script desde la raíz del proyecto"
    exit 1
fi

# Iniciar Backend
echo -e "${BLUE}📦 Iniciando Backend...${NC}"
cd backend

# Verificar si node_modules existe
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⏳ Instalando dependencias del backend...${NC}"
    npm install --legacy-peer-deps
fi

# Iniciar en background
npm start > ../backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}✅ Backend iniciado (PID: $BACKEND_PID)${NC}"

# Volver a raíz
cd ..

# Esperar a que el backend esté listo
echo -e "${YELLOW}⏳ Esperando a que Backend esté listo...${NC}"
sleep 3

# Iniciar Frontend
echo -e "${BLUE}📦 Iniciando Frontend...${NC}"
cd frontend

# Verificar si node_modules existe
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⏳ Instalando dependencias del frontend...${NC}"
    npm install --legacy-peer-deps
fi

# Iniciar en background
npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}✅ Frontend iniciado (PID: $FRONTEND_PID)${NC}"

cd ..

echo ""
echo "╔═══════════════════════════════════════════════════════════════╗"
echo "║                 ✅ SERVIDORES INICIADOS ✅                   ║"
echo "╚═══════════════════════════════════════════════════════════════╝"
echo ""
echo -e "${GREEN}🌐 ACCESO A LA APLICACIÓN:${NC}"
echo "   • Web:   ${BLUE}http://localhost:3000${NC}"
echo "   • API:   ${BLUE}http://localhost:5000/api${NC}"
echo ""
echo -e "${YELLOW}📋 COMANDOS ÚTILES:${NC}"
echo "   • Ver logs backend:  tail -f backend.log"
echo "   • Ver logs frontend: tail -f frontend.log"
echo "   • Parar todo:        pkill -f 'npm (start|run dev)'"
echo ""
echo -e "${GREEN}✨ La aplicación está lista para probar${NC}"
echo ""
echo "Presiona Ctrl+C para detener los servidores"
echo ""

# Mantener el script corriendo
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; echo -e '\n\n${YELLOW}⏹️  Servidores detenidos${NC}'; exit" INT TERM

# Esperar a que terminen
wait
