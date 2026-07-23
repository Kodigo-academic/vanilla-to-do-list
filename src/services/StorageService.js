export class StorageService {
    constructor(storageKey = 'tasks') {
        this.storageKey = storageKey;
    }

    getTasks() {
        try {
            const savedTasks = localStorage.getItem(this.storageKey);
            return savedTasks ? JSON.parse(savedTasks) : [];
        } catch (error) {
            console.error("Error leyendo los datos guardados:", error);
            return [];
        }
    }

    saveTasks(tasks) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(tasks));
        } catch (error) {
            console.error("Error guardando los datos:", error);
        }
    }
}