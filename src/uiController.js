export class UIController {
  constructor(service) {
    this.service = service;
    this.taskListEl = document.getElementById('taskList');
    this.inputEl = document.getElementById('taskInput');
    this.addBtn = document.getElementById('addBtn');
    this.statsEl = document.getElementById('stats');
    this.filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

    this._bindEvents();
    this.render();
  }

  _bindEvents() {
    this.addBtn.addEventListener('click', () => this._handleAdd());
    this.inputEl.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this._handleAdd();
    });

    this.filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.getAttribute('data-filter');
        this.service.setFilter(f);
        this._updateFilterUI(f);
        this.render();
      });
    });
  }

  _handleAdd() {
    try {
      this.service.add(this.inputEl.value);
      this.inputEl.value = '';
      this.render();
    } catch (err) {
      // UI-friendly error handling
      alert(err.message || 'Error al agregar la tarea');
    }
  }

  _createTaskElement(task) {
    const wrapper = document.createElement('div');
    wrapper.className = 'task-item' + (task.completed ? ' completed' : '');

    const span = document.createElement('span');
    span.textContent = task.text;

    const buttons = document.createElement('div');
    buttons.className = 'task-buttons';

    const completeBtn = document.createElement('button');
    completeBtn.className = 'complete-btn';
    completeBtn.textContent = task.completed ? 'Reactivar' : 'Completar';
    completeBtn.dataset.id = task.id;
    completeBtn.addEventListener('click', () => {
      try {
        this.service.toggle(Number(completeBtn.dataset.id));
        this.render();
      } catch (err) {
        console.error(err);
      }
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.dataset.id = task.id;
    deleteBtn.addEventListener('click', () => {
      try {
        this.service.delete(Number(deleteBtn.dataset.id));
        this.render();
      } catch (err) {
        console.error(err);
      }
    });

    buttons.appendChild(completeBtn);
    buttons.appendChild(deleteBtn);

    wrapper.appendChild(span);
    wrapper.appendChild(buttons);

    return wrapper;
  }

  _updateFilterUI(activeFilter) {
    this.filterButtons.forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-filter') === activeFilter));
  }

  render() {
    const items = this.service.getFiltered();
    this.taskListEl.innerHTML = '';

    if (items.length === 0) {
      this.taskListEl.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No hay tareas para mostrar</p>';
      this._renderStats();
      return;
    }

    items.forEach((t) => this.taskListEl.appendChild(this._createTaskElement(t)));
    this._renderStats();
  }

  _renderStats() {
    const s = this.service.stats();
    this.statsEl.textContent = `Total: ${s.total} | Completadas: ${s.completed} | Activas: ${s.active}`;
  }
}
