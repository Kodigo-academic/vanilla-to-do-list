import './style.css';
import TodoApp from './app/TodoApp.js';
import LocalStorageTaskRepository from './repositories/LocalStorageTaskRepository.js';
import TaskServices from './services/TaskServices.js';
import TaskRenderer from './ui/TaskRenderer.js';

const taskRepository = new LocalStorageTaskRepository();
const taskService = new TaskServices(taskRepository);
const taskRenderer = new TaskRenderer(document);

const todoApp = new TodoApp(document, taskService, taskRenderer);

todoApp.init();