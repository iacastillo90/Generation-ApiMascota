// Importamos defineConfig para obtener autocompletado y validación en la configuración
import { defineConfig } from 'vite';

// Importamos el plugin oficial de React para habilitar JSX y Fast Refresh
import react from '@vitejs/plugin-react';

// Exportamos la configuración de Vite
export default defineConfig({
  // Registramos el plugin de React para que Vite pueda procesar archivos .jsx
  plugins: [react()],

  server: {
    // Puerto en el que correrá el servidor de desarrollo del frontend
    port: 5173,

    // Configuración del proxy: las peticiones a /api se redirigen al backend Express
    // Esto evita problemas de CORS en desarrollo y permite usar rutas relativas
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // URL del servidor Express
        changeOrigin: true               // Cambia el encabezado "Host" para que coincida con el target
      }
    }
  }
});
