import { Task } from './taskModel.js';

export class TaskService {
  constructor(repository) {
    this.repository = repository;
    this.tasks = this.repository.load().map((t) => new Task(t));
    this.filter = 'all';
  }

  getAll() {
    return [...this.tasks];
  }

  add(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) throw new Error('El texto de la tarea está vacío');

    const id = this.repository.nextId(this.tasks);
    const task = new Task({ id, text: trimmed });
    this.tasks.push(task);
    this._persist();
    return task;
  }

  toggle(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new Error('Tarea no encontrada');
    task.toggle();
    this._persist();
    return task;
  }

  delete(id) {
    const before = this.tasks.length;
    this.tasks = this.tasks.filter((t) => t.id !== id);
    if (this.tasks.length === before) throw new Error('Tarea no encontrada');
    this._persist();
  }

  setFilter(filter) {
    this.filter = filter || 'all';
  }

  getFiltered() {
    if (this.filter === 'active') return this.tasks.filter((t) => !t.completed);
    if (this.filter === 'completed') return this.tasks.filter((t) => t.completed);
    return this.tasks;
  }

  stats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((t) => t.completed).length;
    return { total, completed, active: total - completed };
  }

  _persist() {
    this.repository.save(this.tasks);
  }
}
