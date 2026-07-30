export function createTaskElement(task, onToggle, onDelete) {
    const taskDiv = document.createElement('div');

    taskDiv.className = task.completed
        ? 'task-item completed'
        : 'task-item';

    taskDiv.innerHTML = `
        <span>${task.text}</span>
        <div class="task-buttons">
            <button class="complete-btn" data-id="${task.id}">
                ${task.completed ? 'Reactivar' : 'Completar'}
            </button>
            <button class="delete-btn" data-id="${task.id}">
                Eliminar
            </button>
        </div>
    `;

    taskDiv
        .querySelector('.complete-btn')
        .addEventListener('click', () => onToggle(task.id));

    taskDiv
        .querySelector('.delete-btn')
        .addEventListener('click', () => onDelete(task.id));

    return taskDiv;
}