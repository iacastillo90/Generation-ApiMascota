// Importamos mongoose para gestionar la conexión con MongoDB
const mongoose = require('mongoose');

// Cargamos las variables de entorno definidas en el archivo .env
require('dotenv').config();

// Función asíncrona que establece la conexión con la base de datos
const connectDB = async () => {
  try {
    // Usamos la URI del .env o caemos al valor local por defecto si no está definida
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mascotasdb';

    // Conectamos a MongoDB usando mongoose; await espera que la conexión esté lista
    await mongoose.connect(uri);

    // Si la conexión fue exitosa, mostramos un mensaje en consola
    console.log(`✅ MongoDB conectado correctamente: ${uri}`);
  } catch (error) {
    // Si ocurre un error al conectar, lo mostramos para facilitar el diagnóstico
    console.error('❌ Error al conectar con MongoDB:', error.message);

    // Terminamos el proceso con código 1 (error) para evitar que el servidor siga sin BD
    process.exit(1);
  }
};

// Exportamos la función para usarla en server.js
module.exports = connectDB;
