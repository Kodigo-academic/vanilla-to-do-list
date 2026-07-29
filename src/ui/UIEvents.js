export class UIEvents {
    constructor(taskManager, taskRenderer) {
        this.taskManager = taskManager;
        this.taskRenderer = taskRenderer;

        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.taskList = document.getElementById('taskList');
        this.filterButtonsContainer = document.querySelector('.filter-buttons');
    }

    init() {
        this.addBtn.addEventListener('click', () => this.handleAddTask());

        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleAddTask();
            }
        });

        this.taskList.addEventListener('click', (e) => {
            const target = e.target;
            const id = parseInt(target.getAttribute('data-id'), 10);

            if (isNaN(id)) return;

            if (target.classList.contains('complete-btn')) {
                this.taskManager.toggleTask(id);
                this.refreshUI();
            } else if (target.classList.contains('delete-btn')) {
                this.taskManager.deleteTask(id);
                this.refreshUI();
            }
        });

        this.filterButtonsContainer.addEventListener('click', (e) => {
            const button = e.target.closest('.filter-btn');
            if (!button) return;

            const filter = button.getAttribute('data-filter');
            this.taskManager.setFilter(filter);
            this.taskRenderer.updateFilterButtons(filter);
            this.refreshUI();
        });

        this.refreshUI();
    }

    handleAddTask() {
        try {
            this.taskManager.addTask(this.taskInput.value);
            this.taskInput.value = '';
            this.refreshUI();
        } catch (error) {
            alert(error.message);
        }
    }

    refreshUI() {
        const filteredTasks = this.taskManager.getFilteredTasks();
        const stats = this.taskManager.getStats();

        this.taskRenderer.renderTasks(filteredTasks);
        this.taskRenderer.renderStats(stats);
    }
}