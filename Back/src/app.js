// Importamos Express para crear la aplicación web
const express = require('express');

// Importamos cors para habilitar peticiones entre distintos orígenes (Cross-Origin Resource Sharing)
const cors = require('cors');

// Importamos las rutas de mascotas que definimos en el módulo de rutas
const petRoutes = require('./routes/pet.routes');

// Importamos el middleware de manejo de errores globales
const errorHandler = require('./middlewares/errorHandler');

// Creamos la instancia principal de la aplicación Express
const app = express();

// Habilitamos el parseo de cuerpos JSON en las peticiones entrantes
// Sin esto, req.body estaría vacío al recibir datos en POST/PUT
app.use(express.json());

// Configuramos CORS para permitir solo peticiones desde el frontend en Vite
// Esto es necesario porque el navegador bloquea peticiones entre orígenes distintos
app.use(cors({
  origin: 'http://localhost:5173' // Solo permite el origen del frontend en desarrollo
}));

// Ruta raíz de verificación: útil para confirmar que la API está activa
app.get('/', (req, res) => {
  // Respondemos con un mensaje de bienvenida y la versión de la API
  res.json({
    mensaje: 'API de Mascotas Virtuales 🐾',
    version: '1.0.0'
  });
});

// Montamos el router de mascotas bajo el prefijo /api/pets
// Todas las rutas definidas en pet.routes.js quedarán bajo esta ruta base
app.use('/api/pets', petRoutes);

// Registramos el middleware de errores AL FINAL, después de todas las rutas
// Express reconoce los middlewares de 4 parámetros como manejadores de error
app.use(errorHandler);

// Exportamos la app para usarla en server.js
module.exports = app;
