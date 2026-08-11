const TASKS_STORAGE_KEY = 'tasks';

export function loadTasks() {
    const savedTasks = localStorage.getItem(TASKS_STORAGE_KEY);

    if (!savedTasks) {
        return [];
    }

    try {
        return JSON.parse(savedTasks);
    } catch (error) {
        console.error('Error al cargar las tareas:', error);
        return [];
    }
}

export function saveTasks(tasks) {
    try {
        localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error('Error al guardar las tareas:', error);
    }
}