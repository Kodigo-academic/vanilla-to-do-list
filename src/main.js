import './style.css';
import { loadTasks, saveTasks } from './services/taskStorage.js';
import {
    initializeTasks,
    getTasks,
    createTask,
    toggleTask as toggleTaskManager,
    deleteTask as deleteTaskManager,
    filterTasks as getFilteredTasks
} from './services/taskManager.js';
import {
    renderTasks,
    updateFilterButtons,
    updateStats
} from './ui/taskView.js';

let currentFilter = 'all';
let taskInput;

window.addEventListener('load', () => {
    initializeTasks(loadTasks());
    initializeEvents();
    refreshTasksView();
});

function initializeEvents() {
    const addButton = document.getElementById('addBtn');
    const filterButtons = document.querySelectorAll('.filter-btn');

    taskInput = document.getElementById('taskInput');

    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keydown', handleTaskInputKeydown);

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterTasks(button.dataset.filter);
        });
    });
}

function handleTaskInputKeydown(event) {
    if (event.key === 'Enter') {
        addTask();
    }
}

function addTask() {
    const text = taskInput.value;
    
    if (text === '') {
        alert('Por favor escribe una tarea');
        return;
    }
    
    createTask(text);
    saveTasks(getTasks());
    
    taskInput.value = '';
    
    refreshTasksView();
}

function toggleTask(id) {
    toggleTaskManager(id);
    saveTasks(getTasks());

    refreshTasksView();
}

function deleteTask(id) {
    deleteTaskManager(id);
    saveTasks(getTasks());

    refreshTasksView();
}

function filterTasks(filter) {
    currentFilter = filter;
    refreshTasksView();
}

function refreshTasksView() {
    renderTasks(getFilteredTasks(currentFilter), toggleTask, deleteTask);
    updateFilterButtons(currentFilter);
    updateStats(getTasks());
}
