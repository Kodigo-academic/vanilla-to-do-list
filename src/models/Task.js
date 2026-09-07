/**
 * Representa una tarea de la lista.
 * Unica responsabilidad: guardar y actualizar el estado de una tarea.
 */
export class Task {
  constructor(id, text, completed = false, createdAt = new Date().toISOString()) {
    this.id = id;
    this.text = text;
    this.completed = completed;
    this.createdAt = createdAt;
  }

  toggle() {
    this.completed = !this.completed;
  }

  static fromJSON(data) {
    return new Task(data.id, data.text, data.completed, data.createdAt);
  }
}
