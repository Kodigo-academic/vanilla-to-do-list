export class Task {
  constructor({ id, text, completed = false, createdAt = null }) {
    this.id = id;
    this.text = String(text);
    this.completed = Boolean(completed);
    this.createdAt = createdAt || new Date().toISOString();
  }

  toggle() {
    this.completed = !this.completed;
  }
}
