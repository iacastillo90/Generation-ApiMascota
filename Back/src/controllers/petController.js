// Importamos el modelo Pet para interactuar con la colección en MongoDB
const Pet = require('../models/Pet.mongoose');

// ─────────────────────────────────────────────
// GET /api/pets → Obtener todas las mascotas
// ─────────────────────────────────────────────
const getAllPets = async (req, res) => {
  try {
    // Buscamos todos los documentos en la colección "pets"
    const pets = await Pet.find();

    // Respondemos con código 200 (OK) y el array de mascotas en formato JSON
    res.status(200).json(pets);
  } catch (error) {
    // Si algo falla (error de BD, etc.) respondemos con 500 y el detalle del error
    res.status(500).json({ mensaje: 'Error al obtener las mascotas', error: error.message });
  }
};

// ─────────────────────────────────────────────
// GET /api/pets/:id → Obtener una mascota por su ID
// ─────────────────────────────────────────────
const getPetById = async (req, res) => {
  try {
    // Buscamos la mascota por el ID que viene en los parámetros de la ruta
    const pet = await Pet.findById(req.params.id);

    // Si no existe ningún documento con ese ID, respondemos con 404
    if (!pet) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada' });
    }

    // Si se encontró, respondemos con 200 y el documento
    res.status(200).json(pet);
  } catch (error) {
    // Si el ID tiene un formato incorrecto, Mongoose lanza un CastError
    if (error.name === 'CastError') {
      return res.status(400).json({ mensaje: 'El ID proporcionado no es válido' });
    }

    // Cualquier otro error interno lo devolvemos con 500
    res.status(500).json({ mensaje: 'Error al obtener la mascota', error: error.message });
  }
};

// ─────────────────────────────────────────────
// POST /api/pets → Crear una nueva mascota
// ─────────────────────────────────────────────
const createPet = async (req, res) => {
  try {
    // Verificamos que los campos obligatorios estén presentes en el cuerpo de la petición
    const { name, species, age } = req.body;

    // Si falta alguno, informamos al cliente con un 400 (Bad Request)
    if (!name || !species || age === undefined) {
      return res.status(400).json({ mensaje: 'Los campos name, species y age son obligatorios' });
    }

    // Creamos una instancia del modelo Pet con los datos recibidos del cuerpo
    const nuevaMascota = new Pet(req.body);

    // Guardamos el nuevo documento en MongoDB
    const mascotaGuardada = await nuevaMascota.save();

    // Respondemos con 201 (Created) y la mascota recién creada
    res.status(201).json(mascotaGuardada);
  } catch (error) {
    // Si hay un error de validación de Mongoose (campos requeridos, enum, etc.)
    if (error.name === 'ValidationError') {
      return res.status(400).json({ mensaje: 'Error de validación', error: error.message });
    }

    // Cualquier otro error interno
    res.status(500).json({ mensaje: 'Error al crear la mascota', error: error.message });
  }
};

// ─────────────────────────────────────────────
// PUT /api/pets/:id → Actualizar una mascota existente
// ─────────────────────────────────────────────
const updatePet = async (req, res) => {
  try {
    // Buscamos la mascota por ID y la actualizamos con los datos del body
    // { new: true } → devuelve el documento ya actualizado
    // { runValidators: true } → aplica las validaciones del schema al actualizar
    const mascotaActualizada = await Pet.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    // Si no existe la mascota con ese ID, respondemos con 404
    if (!mascotaActualizada) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada para actualizar' });
    }

    // Si se actualizó correctamente, respondemos con el documento actualizado
    res.status(200).json(mascotaActualizada);
  } catch (error) {
    // Si el ID es inválido (no es un ObjectId de MongoDB)
    if (error.name === 'CastError') {
      return res.status(400).json({ mensaje: 'El ID proporcionado no es válido' });
    }

    // Si hay errores de validación al actualizar
    if (error.name === 'ValidationError') {
      return res.status(400).json({ mensaje: 'Error de validación', error: error.message });
    }

    // Error interno genérico
    res.status(500).json({ mensaje: 'Error al actualizar la mascota', error: error.message });
  }
};

// ─────────────────────────────────────────────
// DELETE /api/pets/:id → Eliminar una mascota
// ─────────────────────────────────────────────
const deletePet = async (req, res) => {
  try {
    // Buscamos y eliminamos la mascota con el ID dado
    const mascotaEliminada = await Pet.findByIdAndDelete(req.params.id);

    // Si no se encontró la mascota, respondemos con 404
    if (!mascotaEliminada) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada para eliminar' });
    }

    // Si se eliminó correctamente, confirmamos con un mensaje descriptivo
    res.status(200).json({
      mensaje: `La mascota "${mascotaEliminada.name}" ha sido liberada al mundo salvaje 🌈`,
      mascotaEliminada
    });
  } catch (error) {
    // Si el ID no tiene el formato correcto de MongoDB
    if (error.name === 'CastError') {
      return res.status(400).json({ mensaje: 'El ID proporcionado no es válido' });
    }

    // Error interno del servidor
    res.status(500).json({ mensaje: 'Error al eliminar la mascota', error: error.message });
  }
};

// Exportamos todas las funciones del controlador para usarlas en las rutas
module.exports = {
  getAllPets,
  getPetById,
  createPet,
  updatePet,
  deletePet
};
