import { Task } from '../models/Task.js';

export class TaskManager {
    constructor(storageService) {
        this.storageService = storageService;
        this.tasks = [];
        this.currentFilter = 'all';
        this.loadTasks();
    }

    loadTasks() {
        const rawTasks = this.storageService.load();
        this.tasks = rawTasks.map(
            (t) => new Task(t.id, t.text, t.completed, t.createdAt)
        );
    }

    saveTasks() {
        this.storageService.save(this.tasks);
    }

    getNextId() {
        return this.tasks.length > 0 
            ? Math.max(...this.tasks.map((t) => t.id)) + 1 
            : 1;
    }

    addTask(text) {
        const cleanText = text.trim();
        if (!cleanText) {
            throw new Error('Por favor escribe una tarea');
        }

        const newTask = new Task(this.getNextId(), cleanText);
        this.tasks.push(newTask);
        this.saveTasks();
        return newTask;
    }

    toggleTask(id) {
        const task = this.tasks.find((t) => t.id === id);
        if (task) {
            task.toggle();
            this.saveTasks();
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter((t) => t.id !== id);
        this.saveTasks();
    }

    setFilter(filter) {
        this.currentFilter = filter;
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'active':
                return this.tasks.filter((t) => !t.completed);
            case 'completed':
                return this.tasks.filter((t) => t.completed);
            case 'all':
            default:
                return this.tasks;
        }
    }

    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter((t) => t.completed).length;
        const active = total - completed;
        return { total, completed, active };
    }
}
