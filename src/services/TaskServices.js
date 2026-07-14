import {
  calculateTaskStats,
  createTask,
  filterTasks,
  getNextTaskId,
} from '../utils/taskUtils.js';

export default class TaskServices {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
    this.tasks = this.taskRepository.loadTasks();
    this.nextTaskId = getNextTaskId(this.tasks);
  }

  addTask(text) {
    if (text === '') {
      return null;
    }

    const newTask = createTask(this.nextTaskId, text);

    this.tasks.push(newTask);
    this.nextTaskId += 1;
    this.saveTasks();

    return newTask;
  }

  getTasks(filter = 'all') {
    return filterTasks(this.tasks, filter);
  }

  toggleTask(taskId) {
    const task = this.tasks.find((currentTask) => currentTask.id === taskId);

    if (!task) {
      return;
    }

    task.completed = !task.completed;
    this.saveTasks();
  }

  deleteTask(taskId) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
    this.saveTasks();
  }

  getStats() {
    return calculateTaskStats(this.tasks);
  }

  saveTasks() {
    this.taskRepository.saveTasks(this.tasks);
  }
}