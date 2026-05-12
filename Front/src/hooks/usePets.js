// Importamos los hooks de React necesarios para manejar estado y efectos
import { useState, useEffect, useCallback } from 'react';

// Importamos las funciones del servicio de API que llaman al backend
import {
  fetchPets,
  createPet,
  updatePet,
  deletePet
} from '../services/api';

// ─────────────────────────────────────────────────────────
// usePets: Hook personalizado que encapsula toda la lógica
// de estado y operaciones CRUD de las mascotas.
// Separa la lógica de la UI, facilitando el mantenimiento.
// ─────────────────────────────────────────────────────────
const usePets = () => {
  // Estado que almacena el array de mascotas obtenido del backend
  const [pets, setPets] = useState([]);

  // Estado booleano que indica si hay una petición en curso (para mostrar spinner)
  const [loading, setLoading] = useState(true);

  // Estado que almacena el mensaje de error si ocurre algún fallo
  const [error, setError] = useState(null);

  // ─────────────────────────────────────────────────────
  // loadPets: Carga todas las mascotas desde la API
  // Usamos useCallback para evitar recrear la función en cada render
  // ─────────────────────────────────────────────────────
  const loadPets = useCallback(async () => {
    try {
      setLoading(true);   // Activamos el indicador de carga
      setError(null);     // Limpiamos cualquier error previo

      // Llamamos al servicio que hace GET /api/pets
      const data = await fetchPets();

      // Actualizamos el estado con el array de mascotas recibido
      setPets(data);
    } catch (err) {
      // Si falla, guardamos el mensaje de error para mostrarlo en la UI
      setError(err.mensaje || 'Error al cargar las mascotas');
    } finally {
      // Sin importar si hubo error, desactivamos el indicador de carga
      setLoading(false);
    }
  }, []); // Sin dependencias: la función no cambia entre renders

  // ─────────────────────────────────────────────────────
  // useEffect: Al montar el componente que use este hook,
  // cargamos automáticamente la lista de mascotas
  // ─────────────────────────────────────────────────────
  useEffect(() => {
    loadPets(); // Ejecutamos la carga inicial al montar
  }, [loadPets]);

  // ─────────────────────────────────────────────────────
  // addPet: Crea una nueva mascota en el backend
  // y la agrega al estado local sin recargar todo
  // ─────────────────────────────────────────────────────
  const addPet = async (petData) => {
    try {
      // Llamamos al servicio que hace POST /api/pets con los datos del formulario
      const nuevaMascota = await createPet(petData);

      // Agregamos la mascota recién creada al final del array local
      setPets((prev) => [...prev, nuevaMascota]);

      return nuevaMascota; // Devolvemos la mascota para uso opcional en la UI
    } catch (err) {
      // Re-lanzamos el error para que el componente que lo llamó pueda manejarlo
      throw err;
    }
  };

  // ─────────────────────────────────────────────────────
  // editPet: Actualiza una mascota existente en el backend
  // y refleja el cambio en el estado local de forma inmutable
  // ─────────────────────────────────────────────────────
  const editPet = async (id, petData) => {
    try {
      // Llamamos al servicio que hace PUT /api/pets/:id
      const mascotaActualizada = await updatePet(id, petData);

      // Actualizamos el array reemplazando solo la mascota modificada
      setPets((prev) =>
        prev.map((p) => (p._id === id ? mascotaActualizada : p))
      );

      return mascotaActualizada;
    } catch (err) {
      throw err;
    }
  };

  // ─────────────────────────────────────────────────────
  // removePet: Elimina una mascota del backend
  // y la quita del array local sin recargar todo
  // ─────────────────────────────────────────────────────
  const removePet = async (id) => {
    try {
      // Llamamos al servicio que hace DELETE /api/pets/:id
      await deletePet(id);

      // Filtramos el array local para quitar la mascota eliminada
      setPets((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      throw err;
    }
  };

  // Exponemos el estado y las funciones para que los componentes puedan usarlos
  return {
    pets,       // Array de mascotas
    loading,    // Boolean: true mientras carga
    error,      // String: mensaje de error o null
    loadPets,   // Función para recargar manualmente
    addPet,     // Función para crear
    editPet,    // Función para actualizar
    removePet   // Función para eliminar
  };
};

export default usePets;
