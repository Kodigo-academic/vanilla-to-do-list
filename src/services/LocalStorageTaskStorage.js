import { Task } from '../models/Task.js';
import { TaskStorage } from './TaskStorage.js';

const STORAGE_KEY = 'tasks';

/**
 * Implementacion de TaskStorage que guarda las tareas en localStorage.
 * Es sustituible por cualquier otra implementacion de TaskStorage sin
 * que el resto de la aplicacion se entere (LSP).
 */
export class LocalStorageTaskStorage extends TaskStorage {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];

      const savedTasks = JSON.parse(raw);
      return savedTasks.map(Task.fromJSON);
    } catch (error) {
      console.error('No se pudieron leer las tareas guardadas:', error);
      return [];
    }
  }

  save(tasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('No se pudieron guardar las tareas:', error);
    }
  }
}
