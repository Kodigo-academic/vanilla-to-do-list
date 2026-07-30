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
import {
    renderTasks as renderTaskList,
    renderStats
} from "./ui/ui";

window.onload = () => {
  initializeTasks();
  initializeApp(
    addTask, 
    filterTasks, 
    refreshUI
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

    refreshUI();
}

function refreshUI() {

    renderTaskList(
        getFilteredTasks(),
        handleToggleTask,
        handleDeleteTask
    );

    renderStats(
        getStats()
    );

}

function handleToggleTask(id) {

    taskServiceToggle(id);
    refreshUI();

}

function handleDeleteTask(id) {

    taskServiceDelete(id);
    refreshUI();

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

  refreshUI();
}

