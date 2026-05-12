// Importamos Router de Express para definir rutas de forma modular
const { Router } = require('express');

// Importamos las funciones del controlador que manejan la lógica de cada endpoint
const {
  getAllPets,
  getPetById,
  createPet,
  updatePet,
  deletePet
} = require('../controllers/petController');

// Creamos una instancia del router de Express
const router = Router();

// GET /api/pets → Obtiene el listado completo de mascotas
router.get('/', getAllPets);

// GET /api/pets/:id → Obtiene una sola mascota por su ID de MongoDB
router.get('/:id', getPetById);

// POST /api/pets → Crea una nueva mascota con los datos del body
router.post('/', createPet);

// PUT /api/pets/:id → Actualiza los datos de una mascota existente por su ID
router.put('/:id', updatePet);

// DELETE /api/pets/:id → Elimina una mascota de la base de datos por su ID
router.delete('/:id', deletePet);

// Exportamos el router para montarlo en app.js
module.exports = router;
