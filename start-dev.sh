#!/bin/bash

# ╔══════════════════════════════════════════════════════════╗
# ║         MASCOTAS VIRTUALES API - Script de inicio        ║
# ║         Levanta Backend (Express) y Frontend (Vite)      ║
# ╚══════════════════════════════════════════════════════════╝

# Colores ANSI para hacer la salida más legible en terminal
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
RED='\033[0;31m'
NC='\033[0m' # Sin color (reset)

# ASCII Art de bienvenida
echo -e "${CYAN}"
echo " ██████╗ ██╗  ██╗     ███╗   ███╗ █████╗ ███████╗ ██████╗ "
echo " ╚════██╗██║  ██║     ████╗ ████║██╔══██╗██╔════╝██╔════╝ "
echo "  █████╔╝███████║     ██╔████╔██║███████║███████╗██║      "
echo "  ╚═══██╗╚════██║     ██║╚██╔╝██║██╔══██║╚════██║██║      "
echo " ██████╔╝     ██║     ██║ ╚═╝ ██║██║  ██║███████║╚██████╗ "
echo " ╚═════╝      ╚═╝     ╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝ ╚═════╝ "
echo -e "${NC}"
echo -e "${YELLOW}         🐾 Mascotas Virtuales API - Iniciando...${NC}"
echo ""

# ─────────────────────────────────────────────────────────────
# VERIFICACIÓN: Node.js debe estar instalado en el sistema
# ─────────────────────────────────────────────────────────────
if ! command -v node &> /dev/null; then
  echo -e "${RED}❌ Node.js no está instalado. Por favor instálalo desde https://nodejs.org${NC}"
  exit 1  # Salimos con error si Node.js no existe
fi

# Mostramos la versión de Node.js detectada
echo -e "${GREEN}✅ Node.js detectado: $(node --version)${NC}"

# ─────────────────────────────────────────────────────────────
# VERIFICACIÓN: npm debe estar instalado en el sistema
# ─────────────────────────────────────────────────────────────
if ! command -v npm &> /dev/null; then
  echo -e "${RED}❌ npm no está instalado. Por favor instálalo junto a Node.js${NC}"
  exit 1  # Salimos con error si npm no existe
fi

# Mostramos la versión de npm detectada
echo -e "${GREEN}✅ npm detectado: $(npm --version)${NC}"
echo ""

# ─────────────────────────────────────────────────────────────
# INSTALACIÓN DE DEPENDENCIAS DEL BACKEND (si no existen)
# Solo instalamos si la carpeta node_modules no existe para ahorrar tiempo
# ─────────────────────────────────────────────────────────────
echo -e "${YELLOW}📦 Verificando dependencias del Backend...${NC}"

if [ ! -d "Back/node_modules" ]; then
  echo "  → Instalando dependencias del Backend..."
  cd Back && npm install  # Instalamos los paquetes definidos en Back/package.json
  cd ..                   # Volvemos al directorio raíz
  echo -e "${GREEN}  ✅ Dependencias del Backend instaladas${NC}"
else
  echo -e "${GREEN}  ✅ Dependencias del Backend ya existen${NC}"
fi

# ─────────────────────────────────────────────────────────────
# INSTALACIÓN DE DEPENDENCIAS DEL FRONTEND (si no existen)
# ─────────────────────────────────────────────────────────────
echo -e "${YELLOW}📦 Verificando dependencias del Frontend...${NC}"

if [ ! -d "Front/node_modules" ]; then
  echo "  → Instalando dependencias del Frontend..."
  cd Front && npm install  # Instalamos los paquetes definidos en Front/package.json
  cd ..                    # Volvemos al directorio raíz
  echo -e "${GREEN}  ✅ Dependencias del Frontend instaladas${NC}"
else
  echo -e "${GREEN}  ✅ Dependencias del Frontend ya existen${NC}"
fi

echo ""

# ─────────────────────────────────────────────────────────────
# COPIAMOS EL .env.example A .env SI NO EXISTE
# Esto configura las variables de entorno del backend automáticamente
# ─────────────────────────────────────────────────────────────
if [ ! -f "Back/.env" ]; then
  echo -e "${YELLOW}⚙️  Creando archivo .env del Backend desde .env.example...${NC}"
  cp Back/.env.example Back/.env
  echo -e "${GREEN}  ✅ Archivo Back/.env creado${NC}"
fi

echo ""
echo -e "${CYAN}🚀 Iniciando servidores...${NC}"
echo ""

# ─────────────────────────────────────────────────────────────
# INICIAMOS EL BACKEND EN SEGUNDO PLANO
# El proceso de nodemon observa cambios y recarga automáticamente
# ─────────────────────────────────────────────────────────────
cd Back && npm run dev &   # & = lanzar en background (proceso hijo)
BACKEND_PID=$!             # Guardamos el PID del proceso backend
cd ..

# Pequeña pausa para que el backend arranque antes que el frontend
sleep 2

# ─────────────────────────────────────────────────────────────
# INICIAMOS EL FRONTEND EN SEGUNDO PLANO
# Vite levanta el servidor de desarrollo en puerto 5173
# ─────────────────────────────────────────────────────────────
cd Front && npm run dev &  # & = lanzar en background (proceso hijo)
FRONTEND_PID=$!            # Guardamos el PID del proceso frontend
cd ..

# ─────────────────────────────────────────────────────────────
# MENSAJE FINAL: URLs de acceso a los servidores
# ─────────────────────────────────────────────────────────────
echo ""
echo -e "${GREEN}╔════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║   🐾 Mascotas Virtuales API - Activo           ║${NC}"
echo -e "${GREEN}╠════════════════════════════════════════════════╣${NC}"
echo -e "${GREEN}║  Backend  → http://localhost:3000              ║${NC}"
echo -e "${GREEN}║  Frontend → http://localhost:5173              ║${NC}"
echo -e "${GREEN}║  API Docs → http://localhost:3000/api/pets     ║${NC}"
echo -e "${GREEN}╠════════════════════════════════════════════════╣${NC}"
echo -e "${GREEN}║  Para detener: presiona Ctrl+C                 ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════╝${NC}"
echo ""

# ─────────────────────────────────────────────────────────────
# TRAP: Al presionar Ctrl+C, terminamos ambos procesos hijos
# Sin esto, los procesos quedarían corriendo en segundo plano
# ─────────────────────────────────────────────────────────────
cleanup() {
  echo ""
  echo -e "${YELLOW}🛑 Deteniendo servidores...${NC}"
  kill $BACKEND_PID 2>/dev/null   # Terminamos el proceso del backend
  kill $FRONTEND_PID 2>/dev/null  # Terminamos el proceso del frontend
  echo -e "${GREEN}✅ Servidores detenidos. ¡Hasta pronto! 🐾${NC}"
  exit 0
}

# Registramos la función cleanup para que se ejecute al recibir SIGINT (Ctrl+C)
trap cleanup SIGINT SIGTERM

# Esperamos indefinidamente para mantener el script activo
# y que los procesos en background sigan corriendo
wait
