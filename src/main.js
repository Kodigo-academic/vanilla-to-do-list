import './style.css'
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
    
    renderTasks();
    updateStats();
};

function addTask() {
    let input = document.getElementById('taskInput');
    let text = input.value;
    
    if (text == '') {
        alert('Por favor escribe una tarea');
        return;
    }
    
    createTask(text);
    saveTasks(getTasks());
    
    input.value = '';
    
    renderTasks();
    updateStats();
}


function renderTasks() {
    let taskList = document.getElementById('taskList');
    taskList.innerHTML = ''; 

    const filteredTasks = getFilteredTasks(currentFilter);
    if (currentFilter == 'active') {
        filteredTasks = tasks.filter(function(task) {
            return !task.completed;
        });
    } else if (currentFilter == 'completed') {
        filteredTasks = tasks.filter(function(task) {
            return task.completed;
        });
    }
    

    for (let i = 0; i < filteredTasks.length; i++) {
        let task = filteredTasks[i];
        let taskDiv = document.createElement('div');
        taskDiv.className = 'task-item';
        
        if (task.completed) {
            taskDiv.className = 'task-item completed';
        }
        
        taskDiv.innerHTML = 
            `<span>${task.text}</span>
            <div class="task-buttons">
              <button class="complete-btn" data-id="${task.id}">
                ${task.completed ? "Reactivar" : "Completar"}
              </button>
              <button class="delete-btn" data-id="${task.id}">Eliminar</button>
            </div>`;

        let completeBtn = taskDiv.querySelector('.complete-btn');
        let deleteBtn = taskDiv.querySelector('.delete-btn');
        
        completeBtn.onclick = function() {
            toggleTask(parseInt(this.getAttribute('data-id')));
        };
        
        deleteBtn.onclick = function() {
            deleteTask(parseInt(this.getAttribute('data-id')));
        };
        
        taskList.appendChild(taskDiv);
    }
    
    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No hay tareas para mostrar</p>';
    }
}

function toggleTask(id) {
    toggleTaskManager(id);
    saveTasks(getTasks());

    renderTasks();
    updateStats();
}

function deleteTask(id) {
    deleteTaskManager(id);
    saveTasks(getTasks());

    renderTasks();
    updateStats();
}

function filterTasks(filter) {
    currentFilter = filter;
    
    let buttons = document.querySelectorAll('.filter-btn');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    
    if (filter == 'all') {
        buttons[0].classList.add('active');
    } else if (filter == 'active') {
        buttons[1].classList.add('active');
    } else {
        buttons[2].classList.add('active');
    }
    
    renderTasks();
}

function updateStats() {
    const allTasks = getTasks();
    const total = allTasks.length;
    const completed = allTasks.filter(task => task.completed).length;
    const active = allTasks.filter(task => !task.completed).length;

    const statsDiv = document.getElementById('stats');

    statsDiv.textContent =
        `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
}