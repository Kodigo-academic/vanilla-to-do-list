export function initializeApp(
    addTask,
    filterTasks,
    refreshUI
) {

    document.getElementById('addBtn').onclick = addTask;

    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.onclick = () => {
            filterTasks(button.dataset.filter);
        };
    });

    document.getElementById('taskInput').onkeypress = (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    };

    refreshUI();
}