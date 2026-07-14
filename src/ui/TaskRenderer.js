export default class TaskRenderer {
  constructor(document) {
    this.document = document;
    this.taskList = document.getElementById('taskList');
    this.stats = document.getElementById('stats');
    this.filterButtons = document.querySelectorAll('.filter-btn');
  }

  renderTasks(tasks, { onToggleTask, onDeleteTask }) {
    this.taskList.innerHTML = '';

    if (tasks.length === 0) {
      this.renderEmptyMessage();
      return;
    }

    tasks.forEach((task) => {
      const taskElement = this.createTaskElement(
        task,
        onToggleTask,
        onDeleteTask,
      );

      this.taskList.appendChild(taskElement);
    });
  }

  createTaskElement(task, onToggleTask, onDeleteTask) {
    const taskElement = this.document.createElement('div');
    taskElement.className = 'task-item';

    if (task.completed) {
      taskElement.classList.add('completed');
    }

    const taskText = this.document.createElement('span');
    taskText.textContent = task.text;

    const buttonsContainer = this.document.createElement('div');
    buttonsContainer.className = 'task-buttons';

    const completeButton = this.createButton(
      'complete-btn',
      task.completed ? 'Reactivar' : 'Completar',
    );
    completeButton.addEventListener('click', () => onToggleTask(task.id));

    const deleteButton = this.createButton('delete-btn', 'Eliminar');
    deleteButton.addEventListener('click', () => onDeleteTask(task.id));

    buttonsContainer.append(completeButton, deleteButton);
    taskElement.append(taskText, buttonsContainer);

    return taskElement;
  }

  createButton(className, label) {
    const button = this.document.createElement('button');
    button.className = className;
    button.textContent = label;

    return button;
  }

  renderEmptyMessage() {
    const emptyMessage = this.document.createElement('p');
    emptyMessage.textContent = 'No hay tareas para mostrar';

    emptyMessage.style.textAlign = 'center';
    emptyMessage.style.color = '#999';
    emptyMessage.style.padding = '20px';

    this.taskList.appendChild(emptyMessage);
  }

  renderStats({ total, completed, active }) {
    this.stats.textContent =
      `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
  }

  updateActiveFilter(filter) {
    this.filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle('active', isActive);
    });
  }
}