import "./style.css";
import { initializeApp } from "./app";
import {
    initializeTasks,
    addTask as taskServiceAdd,
    toggleTask as taskServiceToggle,
    deleteTask as taskServiceDelete,
    setFilter,
    getFilteredTasks,
    getStats
} from './services/taskService';

window.onload = () => {
  initializeTasks();
  initializeApp(
    addTask, 
    filterTasks, 
    renderTasks, 
    updateStats
  );
};

function addTask() {
    const input = document.getElementById('taskInput');

    const text = input.value.trim();

    if (!text) {

        alert('Por favor escribe una tarea');

        return;

    }

    taskServiceAdd(text);

    input.value = '';

    renderTasks();

    updateStats();
}

function renderTasks() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  const filteredTasks = getFilteredTasks();

  for (let i = 0; i < filteredTasks.length; i++) {
    let task = filteredTasks[i];
    let taskDiv = document.createElement("div");
    taskDiv.className = "task-item";

    if (task.completed) {
      taskDiv.className = "task-item completed";
    }

    taskDiv.innerHTML = `<span>${task.text}</span>
            <div class="task-buttons">
              <button class="complete-btn" data-id="${task.id}">
                ${task.completed ? "Reactivar" : "Completar"}
              </button>
              <button class="delete-btn" data-id="${task.id}">Eliminar</button>
            </div>`;

    let completeBtn = taskDiv.querySelector(".complete-btn");
    let deleteBtn = taskDiv.querySelector(".delete-btn");

    completeBtn.onclick = function () {
      taskServiceToggle(parseInt(this.getAttribute("data-id")));
        renderTasks();
        updateStats();
    };

    deleteBtn.onclick = function () {
      taskServiceDelete(parseInt(this.getAttribute("data-id")));
      renderTasks();
      updateStats();
    };

    taskList.appendChild(taskDiv);
  }

  if (filteredTasks.length === 0) {
    taskList.innerHTML =
      '<p style="text-align: center; color: #999; padding: 20px;">No hay tareas para mostrar</p>';
  }
}

function toggleTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id == id) {
      tasks[i].completed = !tasks[i].completed;
      break;
    }
  }

  saveTasks(tasks);

  renderTasks();
  updateStats();
}

function deleteTask(id) {
  let newTasks = [];
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id != id) {
      newTasks.push(tasks[i]);
    }
  }
  tasks = newTasks;
  saveTasks(tasks);

  renderTasks();
  updateStats();
}

function filterTasks(filter) {
  setFilter(filter);

  let buttons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  if (filter == "all") {
    buttons[0].classList.add("active");
  } else if (filter == "active") {
    buttons[1].classList.add("active");
  } else {
    buttons[2].classList.add("active");
  }

  renderTasks();
}

function updateStats() {
    const stats = getStats();

    document.getElementById('stats').innerHTML =
        `Total: ${stats.total} | Completadas: ${stats.completed} | Activas: ${stats.active}`;
}
