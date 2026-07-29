export class TaskRenderer {
    constructor(taskListElement, statsElement) {
        this.taskListElement = taskListElement;
        this.statsElement = statsElement;
    }

    renderTasks(tasks) {
        this.taskListElement.innerHTML = '';

        if (tasks.length === 0) {
            this.taskListElement.innerHTML = `
                <p style="text-align: center; color: #999; padding: 20px;">
                    No hay tareas para mostrar
                </p>`;
            return;
        }

        const fragment = document.createDocumentFragment();

        tasks.forEach((task) => {
            const taskDiv = document.createElement('div');
            taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`;

            taskDiv.innerHTML = `
                <span>${this.escapeHTML(task.text)}</span>
                <div class="task-buttons">
                    <button class="complete-btn" data-id="${task.id}">
                        ${task.completed ? 'Reactivar' : 'Completar'}
                    </button>
                    <button class="delete-btn" data-id="${task.id}">Eliminar</button>
                </div>
            `;

            fragment.appendChild(taskDiv);
        });

        this.taskListElement.appendChild(fragment);
    }

    renderStats(stats) {
        const { total, completed, active } = stats;
        this.statsElement.textContent = `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
    }

    updateFilterButtons(activeFilter) {
        const buttons = document.querySelectorAll('.filter-btn');
        buttons.forEach((button) => {
            const filter = button.getAttribute('data-filter');
            if (filter === activeFilter) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
    }

    escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
}