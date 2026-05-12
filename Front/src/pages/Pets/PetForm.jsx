// Importamos useState para manejar el estado del formulario
import { useState } from 'react';

// Lista de opciones válidas para el estado de ánimo (igual al enum del backend)
const MOOD_OPTIONS = [
  { value: 'feliz',      label: '😄 Feliz' },
  { value: 'triste',     label: '😢 Triste' },
  { value: 'emocionado', label: '🤩 Emocionado' },
  { value: 'cansado',    label: '😴 Cansado' },
  { value: 'hambriento', label: '🍖 Hambriento' }
];

// Estilos del formulario de creación de mascotas
const formStyles = `
  .pet-form-card {
    background: #fff;
    border: 1px solid #e0daf8;
    border-radius: 16px;
    padding: 1.75rem;
    box-shadow: 0 4px 20px rgba(124, 110, 247, 0.1);
    margin-bottom: 2rem;
  }

  .pet-form-title {
    font-size: 1.2rem;
    font-weight: 800;
    color: #2d2360;
    margin-bottom: 1.25rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .pet-form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  @media (max-width: 600px) {
    .pet-form-grid {
      grid-template-columns: 1fr;
    }
  }

  .pet-form-field {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .pet-form-label {
    font-size: 0.8rem;
    font-weight: 700;
    color: #2d2360;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .pet-form-input,
  .pet-form-select {
    padding: 0.6rem 0.9rem;
    border: 1.5px solid #e0daf8;
    border-radius: 8px;
    font-family: 'Nunito', sans-serif;
    font-size: 0.95rem;
    color: #2d2360;
    background: #fafafa;
    transition: border-color 0.2s, box-shadow 0.2s;
    width: 100%;
  }

  .pet-form-input:focus,
  .pet-form-select:focus {
    outline: none;
    border-color: #7c6ef7;
    box-shadow: 0 0 0 3px rgba(124, 110, 247, 0.15);
    background: #fff;
  }

  .pet-form-submit {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.7rem 1.75rem;
    background: #7c6ef7;
    color: #fff;
    border: none;
    border-radius: 10px;
    font-family: 'Nunito', sans-serif;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    margin-top: 1.25rem;
  }

  .pet-form-submit:hover {
    background: #5a4fcf;
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(124, 110, 247, 0.3);
  }

  .pet-form-submit:disabled {
    background: #c4bff0;
    cursor: not-allowed;
    transform: none;
  }

  .pet-form-error {
    color: #ef4444;
    font-size: 0.85rem;
    font-weight: 600;
    margin-top: 0.5rem;
  }
`;

// Componente del formulario para crear una nueva mascota
const PetForm = ({ onAddPet }) => {
  // Estado inicial del formulario con los campos requeridos
  const [formData, setFormData] = useState({
    name: '',           // Nombre de la mascota (requerido)
    species: '',        // Especie de la mascota (requerido)
    mood: 'feliz',     // Estado de ánimo (default: feliz)
    age: ''            // Edad en años (requerido, número)
  });

  // Estado para mostrar mensajes de error de validación al usuario
  const [formError, setFormError] = useState('');

  // Estado para indicar que el formulario está siendo enviado (evita doble envío)
  const [submitting, setSubmitting] = useState(false);

  // Manejador genérico de cambios en los inputs del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Actualizamos solo el campo que cambió, manteniendo los demás igual
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Función de envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevenimos la recarga de la página (comportamiento por defecto de form)

    // Validación básica: name y species no pueden estar vacíos
    if (!formData.name.trim() || !formData.species.trim()) {
      setFormError('⚠️ El nombre y la especie son obligatorios');
      return; // Detenemos el envío si hay campos vacíos
    }

    // Limpiamos el error previo
    setFormError('');
    setSubmitting(true); // Indicamos que estamos procesando el envío

    try {
      // Llamamos a la función del hook que crea la mascota en el backend
      await onAddPet({
        ...formData,
        age: Number(formData.age) // Convertimos age a número antes de enviar
      });

      // Reseteamos el formulario a sus valores iniciales tras el éxito
      setFormData({ name: '', species: '', mood: 'feliz', age: '' });
    } catch (err) {
      // Si el backend responde con error, lo mostramos al usuario
      setFormError(err.mensaje || '❌ Error al crear la mascota');
    } finally {
      setSubmitting(false); // Restauramos el estado de envío
    }
  };

  return (
    <>
      {/* Inyectamos los estilos del formulario */}
      <style>{formStyles}</style>

      {/* Tarjeta que contiene el formulario */}
      <div className="pet-form-card">
        {/* Título del formulario */}
        <h2 className="pet-form-title">➕ Adoptar nueva mascota</h2>

        {/* Formulario controlado de React */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="pet-form-grid">

            {/* Campo: Nombre */}
            <div className="pet-form-field">
              <label className="pet-form-label" htmlFor="pet-name">Nombre</label>
              <input
                id="pet-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ej: Firulais, Michi..."
                className="pet-form-input"
                aria-required="true"
              />
            </div>

            {/* Campo: Especie */}
            <div className="pet-form-field">
              <label className="pet-form-label" htmlFor="pet-species">Especie</label>
              <input
                id="pet-species"
                type="text"
                name="species"
                value={formData.species}
                onChange={handleChange}
                placeholder="Ej: Perro, Gato, Dragón..."
                className="pet-form-input"
                aria-required="true"
              />
            </div>

            {/* Campo: Estado de ánimo */}
            <div className="pet-form-field">
              <label className="pet-form-label" htmlFor="pet-mood">Estado de ánimo</label>
              <select
                id="pet-mood"
                name="mood"
                value={formData.mood}
                onChange={handleChange}
                className="pet-form-select"
              >
                {/* Renderizamos las opciones del enum del backend */}
                {MOOD_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Campo: Edad */}
            <div className="pet-form-field">
              <label className="pet-form-label" htmlFor="pet-age">Edad (años)</label>
              <input
                id="pet-age"
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Ej: 3"
                min="0"
                className="pet-form-input"
                aria-required="true"
              />
            </div>

          </div>

          {/* Mensaje de error de validación */}
          {formError && (
            <p className="pet-form-error" role="alert">{formError}</p>
          )}

          {/* Botón de envío: deshabilitado mientras se procesa */}
          <button
            type="submit"
            id="btn-crear-mascota"
            className="pet-form-submit"
            disabled={submitting}
            aria-label="Crear nueva mascota"
          >
            {submitting ? '⏳ Adoptando...' : '🐾 Adoptar mascota'}
          </button>
        </form>
      </div>
    </>
  );
};

// Exportamos el componente para usarlo en la página de mascotas
export default PetForm;
