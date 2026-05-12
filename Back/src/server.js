// Importamos la configuración de la aplicación Express
const app = require('./app');

// Importamos la función que conecta con MongoDB
const connectDB = require('./database/mongoose');

// Cargamos las variables de entorno desde el archivo .env
require('dotenv').config();

// Definimos el puerto del servidor; usamos el de .env o 3000 como valor por defecto
const PORT = process.env.PORT || 3000;

// Función principal que conecta la BD y luego inicia el servidor HTTP
const startServer = async () => {
  // Primero establecemos la conexión con MongoDB
  // Si falla, connectDB llama a process.exit(1) y el servidor no arranca
  await connectDB();

  // Una vez que la BD está conectada, levantamos el servidor Express
  app.listen(PORT, () => {
    // Mensaje de confirmación visible en la terminal al iniciar
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📋 Endpoints disponibles en http://localhost:${PORT}/api/pets`);
  });
};

// Ejecutamos la función principal para arrancar todo el sistema
startServer();
