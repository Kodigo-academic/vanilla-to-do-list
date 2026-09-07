/**
 * Convierte texto libre en texto seguro para insertar en HTML,
 * evitando que una tarea con etiquetas HTML (ej. "<img onerror=...>")
 * se ejecute como codigo (proteccion basica contra XSS).
 */
export function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
