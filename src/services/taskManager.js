let tasks = [];
let nextTaskId = 1;

export function initializeTasks(initialTasks) {
    tasks = initialTasks;
    nextTaskId = tasks.length > 0
        ? Math.max(...tasks.map(task => task.id)) + 1
        : 1;
}

export function getTasks() {
    return tasks;
}

export function createTask(text) {
    const newTask = {
        id: nextTaskId++,
        text,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);

    return newTask;
}

export function toggleTask(id) {
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return false;
    }

    task.completed = !task.completed;
    return true;
}

export function deleteTask(id) {
    const initialLength = tasks.length;

    tasks = tasks.filter(task => task.id !== id);

    return tasks.length < initialLength;
}

export function filterTasks(filter) {
    if (filter === 'active') {
        return tasks.filter(task => !task.completed);
    }

    if (filter === 'completed') {
        return tasks.filter(task => task.completed);
    }

    return tasks;
}