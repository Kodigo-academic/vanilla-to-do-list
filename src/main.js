import './style.css';
import { StorageService } from './services/StorageService.js';
import { TaskManager } from './services/TaskManager.js';
import { TaskRenderer } from './ui/TaskRenderer.js';
import { UIEvents } from './ui/UIEvents.js';

document.addEventListener('DOMContentLoaded', () => {
    const storageService = new StorageService('tasks');
    const taskManager = new TaskManager(storageService);

    const taskListElement = document.getElementById('taskList');
    const statsElement = document.getElementById('stats');

    const taskRenderer = new TaskRenderer(taskListElement, statsElement);
    const uiEvents = new UIEvents(taskManager, taskRenderer);

    uiEvents.init();
});