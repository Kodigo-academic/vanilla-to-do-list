export class TaskRepository {
  constructor(storageKey = 'tasks') {
    this.storageKey = storageKey;
  }

  load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.error('TaskRepository.load error:', err);
      return [];
    }
  }

  save(tasks) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(tasks));
    } catch (err) {
      console.error('TaskRepository.save error:', err);
    }
  }

  nextId(tasks) {
    if (!Array.isArray(tasks) || tasks.length === 0) return 1;
    return Math.max(...tasks.map((t) => t.id)) + 1;
  }
}
