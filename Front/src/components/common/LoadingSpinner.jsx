// Spinner de carga animado con CSS puro
// Accesible: usa role="status" y aria-label para lectores de pantalla

// Estilos inline del spinner (keyframes no pueden estar en style inline,
// por eso los inyectamos con una etiqueta <style> dentro del componente)
const spinnerStyles = `
  @keyframes spin {
    0%   { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  .spinner-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
    gap: 1rem;
  }

  .spinner-ring {
    width: 52px;
    height: 52px;
    border: 5px solid #e0daf8;
    border-top-color: #7c6ef7;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  .spinner-text {
    font-size: 0.95rem;
    color: #8884a8;
    font-weight: 600;
  }
`;

// Componente funcional del spinner de carga
const LoadingSpinner = () => {
  return (
    <>
      {/* Inyectamos los keyframes que no pueden ir en un style object de React */}
      <style>{spinnerStyles}</style>

      {/* Contenedor accesible con role y aria-label para lectores de pantalla */}
      <div
        className="spinner-wrapper"
        role="status"
        aria-label="Cargando mascotas..."
      >
        {/* Anillo animado del spinner */}
        <div className="spinner-ring" />

        {/* Texto visible de carga */}
        <p className="spinner-text">Cargando mascotas... 🐾</p>
      </div>
    </>
  );
};

// Exportamos para usarlo en cualquier página que necesite indicar carga
export default LoadingSpinner;
