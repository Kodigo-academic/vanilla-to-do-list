export function renderTasks(tasks, onToggleTask, onDeleteTask) {
    const taskList = document.getElementById('taskList');

    if (tasks.length === 0) {
        taskList.replaceChildren(createEmptyMessage());
        return;
    }

    const taskElements = tasks.map(task => createTaskElement(task, onToggleTask, onDeleteTask));

    taskList.replaceChildren(...taskElements);
}

function createEmptyMessage() {
    const emptyMessage = document.createElement('p');

    emptyMessage.style.textAlign = 'center';
    emptyMessage.style.color = '#999';
    emptyMessage.style.padding = '20px';
    emptyMessage.textContent = 'No hay tareas para mostrar';

    return emptyMessage;
}

function createTaskElement(task, onToggleTask, onDeleteTask) {
    const taskDiv = document.createElement('div');
    const taskText = document.createElement('span');
    const taskButtons = document.createElement('div');
    const completeButton = document.createElement('button');
    const deleteButton = document.createElement('button');

    taskDiv.className = task.completed ? 'task-item completed' : 'task-item';
    taskText.textContent = task.text;
    taskButtons.className = 'task-buttons';

    completeButton.className = 'complete-btn';
    completeButton.textContent = task.completed ? 'Reactivar' : 'Completar';
    completeButton.addEventListener('click', () => onToggleTask(task.id));

    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Eliminar';
    deleteButton.addEventListener('click', () => onDeleteTask(task.id));

    taskButtons.append(completeButton, deleteButton);
    taskDiv.append(taskText, taskButtons);

    return taskDiv;
}

export function updateFilterButtons(activeFilter) {
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(button => {
        const isActive = button.dataset.filter === activeFilter;
        button.classList.toggle('active', isActive);
    });
}

export function updateStats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const active = tasks.filter(task => !task.completed).length;

    const statsDiv = document.getElementById('stats');

    statsDiv.textContent =
        `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
}
