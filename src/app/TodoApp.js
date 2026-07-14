export default class TodoApp {
  constructor(document, taskService, taskRenderer) {
    this.document = document;
    this.taskService = taskService;
    this.taskRenderer = taskRenderer;
    this.currentFilter = 'all';

    this.taskInput = document.getElementById('taskInput');
    this.addButton = document.getElementById('addBtn');
  }

  init() {
    this.bindEvents();
    this.render();
  }

  bindEvents() {
    this.addButton.addEventListener('click', () => this.handleAddTask());

    this.taskInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        this.handleAddTask();
      }
    });

    this.taskRenderer.filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        this.changeFilter(button.dataset.filter);
      });
    });
  }

  handleAddTask() {
    const newTask = this.taskService.addTask(this.taskInput.value);

    if (!newTask) {
      alert('Por favor escribe una tarea');
      return;
    }

    this.taskInput.value = '';
    this.render();
  }

  toggleTask(taskId) {
    this.taskService.toggleTask(taskId);
    this.render();
  }

  deleteTask(taskId) {
    this.taskService.deleteTask(taskId);
    this.render();
  }

  changeFilter(filter) {
    this.currentFilter = filter;
    this.render();
  }

  render() {
    const visibleTasks = this.taskService.getTasks(this.currentFilter);

    this.taskRenderer.renderTasks(visibleTasks, {
      onToggleTask: (taskId) => this.toggleTask(taskId),
      onDeleteTask: (taskId) => this.deleteTask(taskId),
    });

    this.taskRenderer.renderStats(this.taskService.getStats());
    this.taskRenderer.updateActiveFilter(this.currentFilter);
  }
}