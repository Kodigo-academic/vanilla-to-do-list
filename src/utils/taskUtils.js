export function createTask(id, text) {
  return {
    id,
    text,
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

export function getNextTaskId(tasks) {
  if (tasks.length === 0) {
    return 1;
  }

  const highestTaskId = Math.max(...tasks.map((task) => task.id));
  return highestTaskId + 1;
}

export function filterTasks(tasks, filter) {
  const filters = {
    all: () => tasks,
    active: () => tasks.filter((task) => !task.completed),
    completed: () => tasks.filter((task) => task.completed),
  };

  return filters[filter]?.() ?? tasks;
}

export function calculateTaskStats(tasks) {
  const completed = tasks.filter((task) => task.completed).length;

  return {
    total: tasks.length,
    completed,
    active: tasks.length - completed,
  };
}