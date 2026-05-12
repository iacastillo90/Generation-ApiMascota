// Importamos mongoose para definir el esquema y el modelo de datos
const mongoose = require('mongoose');

// Definimos el esquema que describe la estructura de una mascota en la base de datos
const petSchema = new mongoose.Schema({
  // Nombre de la mascota: obligatorio y sin espacios al inicio/fin (trim)
  name: {
    type: String,       // Solo acepta texto
    required: [true, 'El nombre de la mascota es obligatorio'],  // Validación: campo requerido
    trim: true          // Elimina espacios en blanco al inicio y al final
  },

  // Especie de la mascota (ej: perro, gato, dragón, etc.)
  species: {
    type: String,       // Solo acepta texto
    required: [true, 'La especie de la mascota es obligatoria'], // Campo requerido
    trim: true          // Elimina espacios innecesarios
  },

  // Estado de ánimo actual de la mascota; solo admite valores del enum
  mood: {
    type: String,       // Solo acepta texto
    default: 'feliz',   // Si no se especifica, la mascota nace feliz 🐾
    enum: {
      // Lista de valores permitidos para el estado de ánimo
      values: ['feliz', 'triste', 'emocionado', 'cansado', 'hambriento'],
      message: 'El estado de ánimo "{VALUE}" no es válido'  // Mensaje de error si el valor no está en la lista
    }
  },

  // Edad de la mascota en años; no puede ser negativa
  age: {
    type: Number,       // Solo acepta números
    required: [true, 'La edad de la mascota es obligatoria'],  // Campo requerido
    min: [0, 'La edad no puede ser un número negativo']         // Validación de mínimo
  },

  // Fecha de registro de la mascota; se asigna automáticamente al crear el documento
  createdAt: {
    type: Date,         // Tipo fecha
    default: Date.now   // Valor por defecto: la fecha y hora actuales del servidor
  }
});

// Creamos el modelo 'Pet' basado en el esquema definido arriba
// Mongoose usará la colección "pets" en MongoDB (plural y minúsculas del nombre)
const Pet = mongoose.model('Pet', petSchema);

// Exportamos el modelo para usarlo en los controladores
module.exports = Pet;
