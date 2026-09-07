/**
 * Unica responsabilidad: mostrar el resumen de tareas (total, completadas,
 * activas). No calcula nada, solo pinta los numeros que recibe.
 */
export class StatsView {
  #container;

  constructor(container) {
    this.#container = container;
  }

  render({ total, completed, active }) {
    this.#container.textContent = `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
  }
}
