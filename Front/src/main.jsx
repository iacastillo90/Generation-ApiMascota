// Importamos StrictMode de React para detectar problemas potenciales en desarrollo
import { StrictMode } from 'react';

// Importamos createRoot: nueva API de React 18 para renderizar la app
import { createRoot } from 'react-dom/client';

// Importamos BrowserRouter para habilitar el enrutamiento basado en el historial del navegador
import { BrowserRouter } from 'react-router-dom';

// Importamos el componente raíz de la aplicación
import App from './App';

// Importamos los estilos globales que definen la paleta de colores y el reset CSS
import './assets/styles/global.css';

// Seleccionamos el elemento del DOM donde React montará la aplicación
// Este div con id="root" está definido en index.html
const rootElement = document.getElementById('root');

// Creamos la raíz de React 18 en el elemento encontrado
const root = createRoot(rootElement);

// Renderizamos la app dentro de StrictMode (solo afecta en desarrollo)
// y dentro de BrowserRouter para habilitar la navegación SPA
root.render(
  <StrictMode>
    {/* BrowserRouter provee el contexto de routing a toda la aplicación */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
