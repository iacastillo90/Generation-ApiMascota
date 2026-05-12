// Middleware de manejo global de errores en Express
// Express identifica este middleware por tener exactamente 4 parámetros: (err, req, res, next)
// Debe registrarse DESPUÉS de todas las rutas en app.js para capturar errores no manejados

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // Mostramos el stack del error en la consola del servidor para facilitar el debugging
  console.error('❌ Error no manejado:', err.stack);

  // Respondemos con código 500 (Internal Server Error) y un mensaje descriptivo en JSON
  // Esto evita que el servidor envíe respuestas vacías o HTML de error por defecto
  res.status(500).json({
    mensaje: 'Ocurrió un error interno en el servidor',
    error: err.message || 'Error desconocido'
  });
};

// Exportamos el middleware para registrarlo en app.js
module.exports = errorHandler;
