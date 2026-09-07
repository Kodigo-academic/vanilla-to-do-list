import { Task } from '../models/Task.js';

export const TaskFilter = Object.freeze({
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
});

/**
 * Contiene toda la logica de negocio de las tareas: agregar, completar,
 * eliminar, filtrar y calcular estadisticas. No sabe nada de HTML ni del
 * DOM (esa es tarea de las vistas), y no sabe si las tareas se guardan en
 * localStorage o en otro lado (recibe un TaskStorage por parametro, DIP).
 */
export class TaskService {
  #storage;
  #tasks;
  #nextId;

  constructor(storage) {
    this.#storage = storage;
    this.#tasks = this.#storage.load();
    this.#nextId = this.#calculateNextId(this.#tasks);
  }

  #calculateNextId(tasks) {
    if (tasks.length === 0) return 1;
    return Math.max(...tasks.map((task) => task.id)) + 1;
  }

  getAll() {
    return [...this.#tasks];
  }

  getFiltered(filter) {
    switch (filter) {
      case TaskFilter.ACTIVE:
        return this.#tasks.filter((task) => !task.completed);
      case TaskFilter.COMPLETED:
        return this.#tasks.filter((task) => task.completed);
      default:
        return this.getAll();
    }
  }

  getStats() {
    const total = this.#tasks.length;
    const completed = this.#tasks.filter((task) => task.completed).length;
    return { total, completed, active: total - completed };
  }

  add(text) {
    const trimmedText = text.trim();
    if (!trimmedText) {
      throw new Error('Por favor escribe una tarea');
    }

    const task = new Task(this.#nextId++, trimmedText);
    this.#tasks.push(task);
    this.#persist();
    return task;
  }

  toggle(id) {
    const task = this.#tasks.find((currentTask) => currentTask.id === id);
    if (!task) return;

    task.toggle();
    this.#persist();
  }

  delete(id) {
    this.#tasks = this.#tasks.filter((task) => task.id !== id);
    this.#persist();
  }

  #persist() {
    this.#storage.save(this.#tasks);
  }
}
