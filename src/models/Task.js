class Task {
    constructor(text) {
        this.id = Date.now();
        this.text = text;
        this.completed = false;
    }
}

export class TaskService {
    constructor(storageService) {
        this.storageService = storageService;
        this.tasks = this.storageService.getTasks();
        this.currentFilter = 'all';
    }

    addTask(text) {
        const newTask = new Task(text);
        this.tasks.push(newTask);
        this.save();
        return newTask;
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.save();
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.save();
    }

    setFilter(filter) {
        this.currentFilter = filter;
    }

    getFilteredTasks() {
        if (this.currentFilter === 'active') {
            return this.tasks.filter(t => !t.completed);
        }
        if (this.currentFilter === 'completed') {
            return this.tasks.filter(t => t.completed);
        }
        return this.tasks;
    }

    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const active = total - completed;
        return { total, completed, active };
    }

    save() {
        this.storageService.saveTasks(this.tasks);
    }
}