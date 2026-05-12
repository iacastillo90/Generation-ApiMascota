// Importamos Routes y Route de react-router-dom para definir la navegación de la app
import { Routes, Route } from 'react-router-dom';

// Importamos las páginas que corresponden a cada ruta
import Home from '../pages/Home/index';  // Página de inicio con hero section
import Pets from '../pages/Pets/index';  // Página con listado y gestión de mascotas

// Componente que define las rutas de la aplicación
// Se renderiza dentro de App.jsx que ya tiene el BrowserRouter
const AppRoutes = () => {
  return (
    // Routes es el contenedor que evalúa qué Route debe renderizar según la URL actual
    <Routes>
      {/* Ruta raíz: muestra la página de inicio */}
      <Route path="/" element={<Home />} />

      {/* Ruta de mascotas: muestra la lista y gestión de mascotas */}
      <Route path="/pets" element={<Pets />} />

      {/* Ruta comodín: redirige al inicio si la URL no coincide con ninguna ruta */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

// Exportamos las rutas para usarlas en App.jsx
export default AppRoutes;
