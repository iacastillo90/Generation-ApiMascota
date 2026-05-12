// Importamos axios para hacer peticiones HTTP al backend
import axios from 'axios';

// Creamos una instancia de axios con configuración base reutilizable
// baseURL '/api' se combina con el proxy de Vite para apuntar a http://localhost:3000/api
const api = axios.create({
  baseURL: '/api',              // Ruta base relativa (el proxy de Vite la redirige al backend)
  headers: {
    'Content-Type': 'application/json' // Indicamos que enviamos y esperamos JSON
  }
});

// ─────────────────────────────────────────────────────────
// GET /api/pets → Obtiene todas las mascotas del servidor
// ─────────────────────────────────────────────────────────
export const fetchPets = async () => {
  try {
    // Hacemos la petición GET y esperamos la respuesta del backend
    const response = await api.get('/pets');
    // Devolvemos solo el array de mascotas (data), no el objeto completo de axios
    return response.data;
  } catch (error) {
    // Si el servidor responde con un error o falla la red, lo re-lanzamos
    throw error.response?.data || error;
  }
};

// ─────────────────────────────────────────────────────────
// GET /api/pets/:id → Obtiene una mascota específica por ID
// ─────────────────────────────────────────────────────────
export const fetchPetById = async (id) => {
  try {
    // Construimos la URL con el ID dinámico en la ruta
    const response = await api.get(`/pets/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// ─────────────────────────────────────────────────────────
// POST /api/pets → Crea una nueva mascota con los datos dados
// ─────────────────────────────────────────────────────────
export const createPet = async (data) => {
  try {
    // Enviamos los datos de la nueva mascota en el cuerpo de la petición POST
    const response = await api.post('/pets', data);
    // Devolvemos la mascota recién creada (con su _id de MongoDB)
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// ─────────────────────────────────────────────────────────
// PUT /api/pets/:id → Actualiza los datos de una mascota existente
// ─────────────────────────────────────────────────────────
export const updatePet = async (id, data) => {
  try {
    // Enviamos los datos actualizados en el cuerpo de la petición PUT
    const response = await api.put(`/pets/${id}`, data);
    // Devolvemos el documento actualizado que nos regresa el backend
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// ─────────────────────────────────────────────────────────
// DELETE /api/pets/:id → Elimina una mascota por su ID
// ─────────────────────────────────────────────────────────
export const deletePet = async (id) => {
  try {
    // Enviamos la petición DELETE con el ID en la URL
    const response = await api.delete(`/pets/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
