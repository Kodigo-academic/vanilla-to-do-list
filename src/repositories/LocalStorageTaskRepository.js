const STORAGE_KEY = 'tasks';

export default class LocalStorageTaskRepository {
  loadTasks() {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);

      if (!savedTasks) {
        return [];
      }

      const tasks = JSON.parse(savedTasks);
      return Array.isArray(tasks) ? tasks : [];
    } catch {
      return [];
    }
  }

  saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }
}