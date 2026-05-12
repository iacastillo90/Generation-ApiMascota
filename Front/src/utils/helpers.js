// ─────────────────────────────────────────────────────────
// getMoodEmoji: Devuelve un emoji representativo para cada
// estado de ánimo de la mascota, haciendo la UI más expresiva
// ─────────────────────────────────────────────────────────
export const getMoodEmoji = (mood) => {
  // Mapeamos cada valor del enum a un emoji representativo
  const moodMap = {
    feliz:      '😄', // Cara sonriente para mascota feliz
    triste:     '😢', // Cara triste para mascota melancólica
    emocionado: '🤩', // Cara entusiasmada para mascota emocionada
    cansado:    '😴', // Cara dormida para mascota cansada
    hambriento: '🍖'  // Hueso de comida para mascota hambrienta
  };

  // Si el mood existe en el mapa, lo devolvemos; de lo contrario, un emoji neutro
  return moodMap[mood] || '🐾';
};

// ─────────────────────────────────────────────────────────
// formatAge: Convierte la edad numérica en un texto legible
// con la forma correcta de singular/plural en español
// ─────────────────────────────────────────────────────────
export const formatAge = (age) => {
  // Verificamos que la edad sea un número válido
  if (age === undefined || age === null || isNaN(age)) return 'Edad desconocida';

  // Usamos singular "año" si es 1, plural "años" para el resto
  return `${age} ${age === 1 ? 'año' : 'años'}`;
};
