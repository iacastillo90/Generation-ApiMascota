// Importamos el hook personalizado que maneja el estado de mascotas
import usePets from '../../hooks/usePets';

// Importamos los subcomponentes de esta sección
import LoadingSpinner from '../../components/common/LoadingSpinner';
import PetCard from './PetCard';
import PetForm from './PetForm';

// Estilos de la página de mascotas
const petsPageStyles = `
  .pets-page {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 1.5rem;
  }

  .pets-page-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 2rem;
  }

  .pets-page-title {
    font-size: 2rem;
    font-weight: 800;
    color: #2d2360;
    letter-spacing: -0.02em;
  }

  .pets-count-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    height: 32px;
    padding: 0 0.75rem;
    background: #7c6ef7;
    color: #fff;
    border-radius: 100px;
    font-size: 0.9rem;
    font-weight: 700;
  }

  .pets-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
    gap: 1.25rem;
  }

  .pets-error {
    background: #fff1f1;
    border: 1px solid #fecaca;
    border-radius: 12px;
    padding: 1rem 1.5rem;
    color: #ef4444;
    font-weight: 600;
    margin-bottom: 1.5rem;
  }

  .pets-empty {
    text-align: center;
    padding: 3rem 1rem;
    color: #8884a8;
  }

  .pets-empty-icon {
    font-size: 4rem;
    display: block;
    margin-bottom: 1rem;
  }

  .pets-empty-text {
    font-size: 1.1rem;
    font-weight: 600;
  }
`;

// Componente de la página principal de mascotas
// Orquesta el hook, el formulario y la grilla de tarjetas
const Pets = () => {
  // Extraemos todo el estado y las funciones del hook de mascotas
  const { pets, loading, error, addPet, editPet, removePet } = usePets();

  // Función que pasa el componente de la tarjeta para actualizar el mood
  const handleUpdateMood = async (id, nuevoMood) => {
    try {
      // Llamamos a editPet del hook con solo el campo mood actualizado
      await editPet(id, { mood: nuevoMood });
    } catch (err) {
      // En un proyecto real, aquí mostraríamos una notificación toast
      console.error('Error al actualizar el estado de ánimo:', err);
    }
  };

  // Función que maneja la eliminación con confirmación del usuario
  const handleDelete = async (id) => {
    // Pedimos confirmación antes de eliminar para evitar borrados accidentales
    const confirmar = window.confirm('¿Estás seguro de liberar a esta mascota? 🌈 No hay vuelta atrás.');
    if (!confirmar) return; // Si cancela, no hacemos nada

    try {
      // Llamamos a removePet del hook que llama al backend y actualiza el estado local
      await removePet(id);
    } catch (err) {
      console.error('Error al liberar la mascota:', err);
    }
  };

  return (
    <>
      {/* Inyectamos los estilos de la página */}
      <style>{petsPageStyles}</style>

      {/* Contenedor principal de la página */}
      <main className="pets-page">

        {/* Encabezado con título y contador de mascotas */}
        <div className="pets-page-header">
          <h1 className="pets-page-title">🐾 Mis Mascotas</h1>
          {/* Badge que muestra el total de mascotas (solo si no está cargando) */}
          {!loading && (
            <span className="pets-count-badge" aria-label={`Total: ${pets.length} mascotas`}>
              {pets.length}
            </span>
          )}
        </div>

        {/* Formulario para crear nuevas mascotas */}
        <PetForm onAddPet={addPet} />

        {/* Mensaje de error si la petición al backend falló */}
        {error && (
          <div className="pets-error" role="alert">
            ❌ {error}
          </div>
        )}

        {/* Indicador de carga mientras se obtienen las mascotas */}
        {loading ? (
          <LoadingSpinner />
        ) : pets.length === 0 ? (
          // Estado vacío: no hay mascotas registradas
          <div className="pets-empty">
            <span className="pets-empty-icon" role="img" aria-label="Sin mascotas">🪺</span>
            <p className="pets-empty-text">
              Aún no tienes mascotas adoptadas. ¡Adopta tu primera mascota virtual! 🐾
            </p>
          </div>
        ) : (
          // Grid de tarjetas: una por cada mascota registrada
          <div className="pets-grid">
            {pets.map((pet) => (
              <PetCard
                key={pet._id}                    // Key única basada en el ID de MongoDB
                pet={pet}                         // Datos de la mascota
                onDelete={handleDelete}           // Función de eliminación con confirmación
                onUpdateMood={handleUpdateMood}   // Función de actualización de mood
              />
            ))}
          </div>
        )}

      </main>
    </>
  );
};

// Exportamos la página de mascotas
export default Pets;
