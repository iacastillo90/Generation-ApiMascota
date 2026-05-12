// Importamos los helpers de utilidad para formatear los datos de la mascota
import { getMoodEmoji, formatAge } from '../../utils/helpers';

// Orden del ciclo de estados de ánimo al presionar "Cambiar ánimo"
// El orden es circular: al llegar al último, vuelve al primero
const MOOD_CYCLE = ['feliz', 'emocionado', 'cansado', 'hambriento', 'triste'];

// Estilos de la tarjeta de mascota con micro-animaciones
const cardStyles = `
  .pet-card {
    background: #fff;
    border: 1px solid #e0daf8;
    border-radius: 16px;
    padding: 1.5rem;
    box-shadow: 0 4px 20px rgba(124, 110, 247, 0.1);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .pet-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 32px rgba(124, 110, 247, 0.2);
  }

  .pet-card-emoji {
    font-size: 3rem;
    text-align: center;
    display: block;
    margin-bottom: 0.25rem;
  }

  .pet-card-name {
    font-size: 1.35rem;
    font-weight: 800;
    color: #2d2360;
    text-align: center;
    letter-spacing: -0.01em;
  }

  .pet-card-info {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .pet-card-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.9rem;
    color: #8884a8;
  }

  .pet-card-row strong {
    color: #2d2360;
    font-weight: 700;
  }

  .pet-mood-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.2rem 0.75rem;
    background: #f0eeff;
    border: 1px solid #e0daf8;
    border-radius: 100px;
    font-size: 0.85rem;
    font-weight: 700;
    color: #7c6ef7;
  }

  .pet-card-divider {
    border: none;
    border-top: 1px solid #f0eeff;
    margin: 0.25rem 0;
  }

  .pet-card-actions {
    display: flex;
    gap: 0.6rem;
    justify-content: space-between;
    margin-top: 0.25rem;
  }

  .btn-mood {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    padding: 0.55rem 0.75rem;
    background: #f0eeff;
    color: #7c6ef7;
    border: 1px solid #e0daf8;
    border-radius: 9px;
    font-family: 'Nunito', sans-serif;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .btn-mood:hover {
    background: #7c6ef7;
    color: #fff;
    border-color: #7c6ef7;
  }

  .btn-release {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    padding: 0.55rem 0.75rem;
    background: #fff1f1;
    color: #f87171;
    border: 1px solid #fecaca;
    border-radius: 9px;
    font-family: 'Nunito', sans-serif;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .btn-release:hover {
    background: #f87171;
    color: #fff;
    border-color: #f87171;
  }
`;

// Componente de tarjeta de mascota individual
// Props:
//   pet         → Objeto mascota con _id, name, species, mood, age
//   onDelete    → Función que recibe el id y elimina la mascota
//   onUpdateMood → Función que recibe (id, nuevoMood) y actualiza el estado
const PetCard = ({ pet, onDelete, onUpdateMood }) => {
  // Determina el próximo estado de ánimo en el ciclo circular
  const handleMoodChange = () => {
    const currentIndex = MOOD_CYCLE.indexOf(pet.mood);
    // Si no encontramos el mood actual, empezamos por el índice 0
    const nextIndex = (currentIndex + 1) % MOOD_CYCLE.length;
    const nextMood = MOOD_CYCLE[nextIndex];

    // Llamamos a la función del hook que actualiza el mood en el backend
    onUpdateMood(pet._id, nextMood);
  };

  return (
    <>
      {/* Inyectamos los estilos de la card */}
      <style>{cardStyles}</style>

      {/* Tarjeta con role="article" para mejor semántica */}
      <article className="pet-card" aria-label={`Mascota: ${pet.name}`}>

        {/* Emoji del estado de ánimo actual (grande y centrado) */}
        <span
          className="pet-card-emoji"
          role="img"
          aria-label={`Estado: ${pet.mood}`}
        >
          {getMoodEmoji(pet.mood)}
        </span>

        {/* Nombre de la mascota */}
        <h3 className="pet-card-name">{pet.name}</h3>

        {/* Información detallada de la mascota */}
        <div className="pet-card-info">
          <div className="pet-card-row">
            <span>🦎 Especie:</span>
            <strong>{pet.species}</strong>
          </div>
          <div className="pet-card-row">
            <span>🎂 Edad:</span>
            <strong>{formatAge(pet.age)}</strong>
          </div>
          <div className="pet-card-row">
            <span>💭 Ánimo:</span>
            {/* Badge visual para el estado de ánimo */}
            <span className="pet-mood-badge">
              {getMoodEmoji(pet.mood)} {pet.mood}
            </span>
          </div>
        </div>

        <hr className="pet-card-divider" />

        {/* Botones de acción de la tarjeta */}
        <div className="pet-card-actions">
          {/* Botón que cicla el estado de ánimo al siguiente en la lista */}
          <button
            id={`btn-mood-${pet._id}`}
            className="btn-mood"
            onClick={handleMoodChange}
            aria-label={`Cambiar ánimo de ${pet.name}`}
          >
            ✨ Cambiar ánimo
          </button>

          {/* Botón que elimina la mascota del sistema */}
          <button
            id={`btn-delete-${pet._id}`}
            className="btn-release"
            onClick={() => onDelete(pet._id)}
            aria-label={`Liberar a ${pet.name}`}
          >
            🌈 Liberar
          </button>
        </div>

      </article>
    </>
  );
};

// Exportamos para usarlo en el grid de mascotas
export default PetCard;
