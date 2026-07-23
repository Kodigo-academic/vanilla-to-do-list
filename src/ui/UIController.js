export class UIController {
    constructor(taskService) {
        this.taskService = taskService;
        
        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.taskList = document.getElementById('taskList');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.statsDiv = document.getElementById('stats');

        this.init();
    }

    init() {
        this.addBtn.addEventListener('click', () => this.handleAddTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleAddTask();
        });

        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e.target));
        });

        this.renderAll();
    }

    handleAddTask() {
        const text = this.taskInput.value.trim();
        if (!text) {
            alert('Por favor escribe una tarea');
            return;
        }

        this.taskService.addTask(text);
        this.taskInput.value = '';
        this.renderAll();
    }

    handleToggle(id) {
        this.taskService.toggleTask(id);
        this.renderAll();
    }

    handleDelete(id) {
        this.taskService.deleteTask(id);
        this.renderAll();
    }

    handleFilter(clickedButton) {
        const filter = clickedButton.getAttribute('data-filter');
        this.taskService.setFilter(filter);

        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        clickedButton.classList.add('active');

        this.renderAll();
    }

    renderAll() {
        this.renderTasks();
        this.renderStats();
    }

    renderTasks() {
        this.taskList.innerHTML = '';
        const filteredTasks = this.taskService.getFilteredTasks();

        if (filteredTasks.length === 0) {
            this.taskList.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No hay tareas para mostrar</p>';
            return;
        }

        filteredTasks.forEach(task => {
            const taskDiv = document.createElement('div');
            taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            taskDiv.innerHTML = `
                <span>${task.text}</span>
                <div class="task-buttons">
                    <button class="complete-btn" data-id="${task.id}">
                        ${task.completed ? "Reactivar" : "Completar"}
                    </button>
                    <button class="delete-btn" data-id="${task.id}">Eliminar</button>
                </div>
            `;

            taskDiv.querySelector('.complete-btn').addEventListener('click', () => this.handleToggle(task.id));
            taskDiv.querySelector('.delete-btn').addEventListener('click', () => this.handleDelete(task.id));

            this.taskList.appendChild(taskDiv);
        });
    }

    renderStats() {
        const stats = this.taskService.getStats();
        this.statsDiv.innerHTML = `Total: ${stats.total} | Completadas: ${stats.completed} | Activas: ${stats.active}`;
    }
}