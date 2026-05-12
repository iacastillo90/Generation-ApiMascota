# 🐾 Mascotas Virtuales API

Una API REST completa con panel de gestión frontend para administrar mascotas virtuales. Desarrollada como monorepo con **Express + MongoDB** en el backend y **React + Vite** en el frontend.

---

## 🛠️ Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

| Herramienta | Versión mínima | Enlace |
|-------------|---------------|--------|
| **Node.js** | 18.x o superior | [nodejs.org](https://nodejs.org) |
| **npm** | 9.x o superior | Incluido con Node.js |
| **MongoDB** | 6.x o superior (corriendo localmente) | [mongodb.com](https://www.mongodb.com/try/download/community) |

> ⚠️ **Importante**: MongoDB debe estar ejecutándose en tu máquina antes de iniciar el proyecto. Por defecto se conecta a `mongodb://127.0.0.1:27017/mascotasdb`.

---

## ⚡ Instalación rápida

```bash
# 1. Clona el repositorio
git clone <URL_DEL_REPOSITORIO>
cd mascotas-virtuales-api

# 2. Instala todas las dependencias (raíz + Back + Front)
npm run install:all
```

---

## 🚀 Ejecutar en desarrollo

### Opción 1: Script npm (recomendado)

```bash
npm start
```

Esto lanza simultáneamente el backend y el frontend usando `concurrently`.

### Opción 2: Script shell

```bash
# Dale permisos de ejecución (solo la primera vez)
chmod +x start-dev.sh

# Ejecuta el script
./start-dev.sh
```

El script verifica dependencias, instala lo necesario y levanta ambos servidores automáticamente.

### URLs de acceso

| Servidor | URL |
|----------|-----|
| 🖥️ Frontend (React) | http://localhost:5173 |
| ⚙️ Backend (Express) | http://localhost:3000 |
| 📋 API Mascotas | http://localhost:3000/api/pets |

---

## 📡 Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/pets` | Obtiene todas las mascotas |
| `GET` | `/api/pets/:id` | Obtiene una mascota por ID |
| `POST` | `/api/pets` | Crea una nueva mascota |
| `PUT` | `/api/pets/:id` | Actualiza una mascota existente |
| `DELETE` | `/api/pets/:id` | Elimina (libera) una mascota |
| `GET` | `/` | Verificación: estado de la API |

### Ejemplo de cuerpo para POST/PUT

```json
{
  "name": "Firulais",
  "species": "Perro",
  "mood": "feliz",
  "age": 3
}
```

### Valores válidos para `mood`

| Valor | Significado |
|-------|-------------|
| `feliz` | 😄 La mascota está contenta |
| `triste` | 😢 La mascota está melancólica |
| `emocionado` | 🤩 La mascota está entusiasmada |
| `cansado` | 😴 La mascota necesita descanso |
| `hambriento` | 🍖 La mascota quiere comer |

---

## 📁 Estructura del proyecto

```
mascotas-virtuales-api/
├── Back/                          # Backend Express + MongoDB
│   ├── src/
│   │   ├── controllers/
│   │   │   └── petController.js   # Lógica CRUD de mascotas
│   │   ├── database/
│   │   │   └── mongoose.js        # Conexión a MongoDB
│   │   ├── middlewares/
│   │   │   └── errorHandler.js    # Manejo global de errores
│   │   ├── models/
│   │   │   └── Pet.mongoose.js    # Schema y modelo de Mongoose
│   │   ├── routes/
│   │   │   └── pet.routes.js      # Definición de rutas REST
│   │   ├── app.js                 # Configuración de Express
│   │   └── server.js              # Punto de entrada del servidor
│   ├── .env.example               # Variables de entorno de ejemplo
│   └── package.json               # Dependencias del backend
│
├── Front/                         # Frontend React + Vite
│   ├── src/
│   │   ├── assets/styles/
│   │   │   └── global.css         # Sistema de diseño y variables CSS
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   └── LoadingSpinner.jsx
│   │   │   └── layout/
│   │   │       └── Navbar.jsx
│   │   ├── hooks/
│   │   │   └── usePets.js         # Custom hook de estado de mascotas
│   │   ├── pages/
│   │   │   ├── Home/index.jsx     # Página de bienvenida
│   │   │   └── Pets/
│   │   │       ├── index.jsx      # Página de gestión de mascotas
│   │   │       ├── PetCard.jsx    # Tarjeta individual de mascota
│   │   │       └── PetForm.jsx    # Formulario de creación
│   │   ├── router/index.jsx       # Configuración de rutas
│   │   ├── services/api.js        # Capa de comunicación con la API
│   │   ├── utils/helpers.js       # Funciones auxiliares
│   │   ├── App.jsx                # Componente raíz
│   │   └── main.jsx               # Punto de entrada de React
│   ├── index.html                 # HTML base
│   ├── vite.config.js             # Configuración de Vite + proxy
│   └── package.json               # Dependencias del frontend
│
├── start-dev.sh                   # Script de inicio con verificaciones
├── package.json                   # Scripts del monorepo + concurrently
└── README.md                      # Esta documentación
```

---

## 🔧 Variables de entorno

Copia el archivo de ejemplo y ajusta los valores:

```bash
cp Back/.env.example Back/.env
```

| Variable | Valor por defecto | Descripción |
|----------|------------------|-------------|
| `PORT` | `3000` | Puerto del servidor Express |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/mascotasdb` | URI de conexión a MongoDB |

---

## 🧪 Prueba rápida de la API con curl

```bash
# Crear una mascota
curl -X POST http://localhost:3000/api/pets \
  -H "Content-Type: application/json" \
  -d '{"name":"Michi","species":"Gato","mood":"feliz","age":2}'

# Obtener todas las mascotas
curl http://localhost:3000/api/pets
```

---

## 📝 Licencia

MIT — Libre para uso personal y educativo.
