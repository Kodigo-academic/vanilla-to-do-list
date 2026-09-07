import { escapeHtml } from '../utils/dom.js';

/**
 * Unica responsabilidad: dibujar la lista de tareas en el DOM.
 * No conoce TaskService ni localStorage; solo recibe tareas para pintar
 * y avisa (via callbacks) cuando el usuario completa o elimina una tarea.
 * Usa delegacion de eventos: un solo listener en el contenedor, en vez de
 * uno nuevo por cada boton en cada render.
 */
export class TaskListView {
  #container;
  #onToggle;
  #onDelete;

  constructor(container, { onToggle, onDelete }) {
    this.#container = container;
    this.#onToggle = onToggle;
    this.#onDelete = onDelete;

    this.#container.addEventListener('click', (event) => this.#handleClick(event));
  }

  #handleClick(event) {
    const button = event.target.closest('button[data-id]');
    if (!button) return;

    const id = Number(button.getAttribute('data-id'));

    if (button.classList.contains('complete-btn')) {
      this.#onToggle(id);
    } else if (button.classList.contains('delete-btn')) {
      this.#onDelete(id);
    }
  }

  render(tasks) {
    if (tasks.length === 0) {
      this.#container.innerHTML = '<p class="empty-message">No hay tareas para mostrar</p>';
      return;
    }

    this.#container.innerHTML = tasks.map((task) => this.#renderTask(task)).join('');
  }

  #renderTask(task) {
    const completedClass = task.completed ? ' completed' : '';
    const actionLabel = task.completed ? 'Reactivar' : 'Completar';

    return `
      <div class="task-item${completedClass}">
        <span>${escapeHtml(task.text)}</span>
        <div class="task-buttons">
          <button class="complete-btn" data-id="${task.id}">${actionLabel}</button>
          <button class="delete-btn" data-id="${task.id}">Eliminar</button>
        </div>
      </div>
    `;
  }
}
