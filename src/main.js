import './style.css';
import { StorageService } from './services/StorageService.js';
import { TaskService } from './services/TaskService.js';
import { UIController } from './ui/UIController.js';

document.addEventListener('DOMContentLoaded', () => {
    const storageService = new StorageService('tasks');
    const taskService = new TaskService(storageService);
    new UIController(taskService);
});