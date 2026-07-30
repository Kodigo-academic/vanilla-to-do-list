import './style.css';

import { TaskRepository } from './taskRepository.js';
import { TaskService } from './taskService.js';
import { UIController } from './uiController.js';

window.addEventListener('DOMContentLoaded', () => {
  const repository = new TaskRepository();
  const service = new TaskService(repository);
  // UIController binds events and renders initial state
  new UIController(service);
});
