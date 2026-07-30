export function createTask(id, text) {
    return {
        id,
        text,
        completed: false,
        createdAt: new Date().toISOString()
    };
}

export function toggleTaskStatus(tasks, id) {
    const task = tasks.find(task => task.id === id);

    if (task) {
        task.completed = !task.completed;
    }

    return tasks;
}

export function removeTask(tasks, id) {
    return tasks.filter(task => task.id !== id);
}