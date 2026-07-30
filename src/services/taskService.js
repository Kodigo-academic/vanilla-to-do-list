import { createTask } from '../models/task';
import { loadTasks, saveTasks } from './storageService';

let tasks = [];
let taskId = 1;
let currentFilter = 'all';

export function initializeTasks() {
    tasks = loadTasks();

    taskId = tasks.length > 0
        ? Math.max(...tasks.map(task => task.id)) + 1
        : 1;
}

export function addTask(text) {
    const newTask = createTask(taskId++, text);

    tasks.push(newTask);

    saveTasks(tasks);
}

export function toggleTask(id) {
    const task = tasks.find(task => task.id === id);

    if (!task) return;

    task.completed = !task.completed;

    saveTasks(tasks);
}

export function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks(tasks);
}

export function setFilter(filter) {
    currentFilter = filter;
}

export function getCurrentFilter() {
    return currentFilter;
}

export function getFilteredTasks() {

    switch (currentFilter) {

        case 'active':
            return tasks.filter(task => !task.completed);

        case 'completed':
            return tasks.filter(task => task.completed);

        default:
            return tasks;
    }

}

export function getStats() {

    const completed = tasks.filter(task => task.completed).length;

    return {

        total: tasks.length,

        completed,

        active: tasks.length - completed

    };

}