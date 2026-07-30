import "./style.css";
import { initializeApp } from "./app";
import {
  initializeTasks,
  addTask as taskServiceAdd,
  toggleTask as taskServiceToggle,
  deleteTask as taskServiceDelete,
  setFilter,
  getFilteredTasks,
  getStats,
} from "./services/taskService";
import { renderTasks as renderTaskList, renderStats } from "./ui/ui";

window.onload = () => {
  initializeTasks();
  initializeApp(addTask, filterTasks, refreshUI);
};

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (!text) {
    alert("Por favor escribe una tarea");
    return;
  }

  taskServiceAdd(text);
  input.value = "";
  refreshUI();
}

function refreshUI() {
  renderTaskList(getFilteredTasks(), handleToggleTask, handleDeleteTask);
  renderStats(getStats());
}

function handleToggleTask(id) {
  taskServiceToggle(id);
  refreshUI();
}

function handleDeleteTask(id) {
  taskServiceDelete(id);
  refreshUI();
}

function filterTasks(filter) {
  setFilter(filter);

  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(button => {
    button.classList.toggle(
        "active",
        button.dataset.filter === filter
    );
});

  refreshUI();
}
