export function renderTasks(tasks, onToggleTask, onDeleteTask) {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.style.textAlign = 'center';
        emptyMessage.style.color = '#999';
        emptyMessage.style.padding = '20px';
        emptyMessage.textContent = 'No hay tareas para mostrar';
        taskList.appendChild(emptyMessage);
        return;
    }

    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = task.completed ? 'task-item completed' : 'task-item';

        const taskText = document.createElement('span');
        taskText.textContent = task.text;

        const taskButtons = document.createElement('div');
        taskButtons.className = 'task-buttons';

        const completeButton = document.createElement('button');
        completeButton.className = 'complete-btn';
        completeButton.textContent = task.completed ? 'Reactivar' : 'Completar';
        completeButton.onclick = () => onToggleTask(task.id);

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.textContent = 'Eliminar';
        deleteButton.onclick = () => onDeleteTask(task.id);

        taskButtons.appendChild(completeButton);
        taskButtons.appendChild(deleteButton);
        taskDiv.appendChild(taskText);
        taskDiv.appendChild(taskButtons);
        taskList.appendChild(taskDiv);
    });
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
