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


window.onload = function() {
    
    initializeTasks(loadTasks());
    
    document.getElementById('addBtn').onclick = addTask;
    
    let filterButtons = document.querySelectorAll('.filter-btn');
    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].onclick = function() {
            filterTasks(this.getAttribute('data-filter'));
        };
    }
    
    document.getElementById('taskInput').onkeypress = function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    };
    
    refreshTasksView();
};

function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value;
    
    if (text === '') {
        alert('Por favor escribe una tarea');
        return;
    }
    
    createTask(text);
    saveTasks(getTasks());
    
    input.value = '';
    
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
