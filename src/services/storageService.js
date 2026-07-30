const STORAGE_KEY = 'tasks';

export function loadTasks() {
    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);

        return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
        console.error('Error al cargar las tareas:', error);
        return [];
    }
}

export function saveTasks(tasks) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error('Error al guardar las tareas:', error);
    }
}