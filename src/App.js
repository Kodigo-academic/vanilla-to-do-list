import { TaskService, TaskFilter } from './services/TaskService.js';
import { LocalStorageTaskStorage } from './services/LocalStorageTaskStorage.js';
import { TaskListView } from './ui/TaskListView.js';
import { StatsView } from './ui/StatsView.js';
import { FilterView } from './ui/FilterView.js';

/**
 * Composition root: arma la aplicacion conectando el servicio de tareas
 * con las vistas. Es la unica clase que conoce a todas las demas piezas;
 * el resto solo conoce las abstracciones que necesita (DIP).
 */
export class App {
  #taskService;
  #taskListView;
  #statsView;
  #currentFilter = TaskFilter.ALL;

  constructor() {
    this.#taskService = new TaskService(new LocalStorageTaskStorage());

    this.#taskListView = new TaskListView(document.getElementById('taskList'), {
      onToggle: (id) => this.#toggleTask(id),
      onDelete: (id) => this.#deleteTask(id),
    });

    this.#statsView = new StatsView(document.getElementById('stats'));

    new FilterView(document.querySelectorAll('.filter-btn'), (filter) => this.#changeFilter(filter));

    this.#bindTaskInput();
    this.#refresh();
  }

  #bindTaskInput() {
    const input = document.getElementById('taskInput');
    const addButton = document.getElementById('addBtn');
    const handleAdd = () => this.#addTask(input);

    addButton.addEventListener('click', handleAdd);
    input.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') handleAdd();
    });
  }

  #addTask(input) {
    try {
      this.#taskService.add(input.value);
      input.value = '';
      this.#refresh();
    } catch (error) {
      alert(error.message);
    }
  }

  #toggleTask(id) {
    this.#taskService.toggle(id);
    this.#refresh();
  }

  #deleteTask(id) {
    this.#taskService.delete(id);
    this.#refresh();
  }

  #changeFilter(filter) {
    this.#currentFilter = filter;
    this.#refresh();
  }

  #refresh() {
    this.#taskListView.render(this.#taskService.getFiltered(this.#currentFilter));
    this.#statsView.render(this.#taskService.getStats());
  }
}
