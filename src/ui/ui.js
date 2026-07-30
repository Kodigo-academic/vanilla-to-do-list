export function renderTasks(
    tasks,
    onToggleTask,
    onDeleteTask
) {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    for (const task of tasks) {

        const taskDiv = document.createElement("div");

        taskDiv.className = task.completed
            ? "task-item completed"
            : "task-item";

        taskDiv.innerHTML = `
            <span>${task.text}</span>

            <div class="task-buttons">

                <button
                    class="complete-btn"
                    data-id="${task.id}">

                    ${task.completed ? "Reactivar" : "Completar"}

                </button>

                <button
                    class="delete-btn"
                    data-id="${task.id}">

                    Eliminar

                </button>

            </div>
        `;

        taskDiv
            .querySelector(".complete-btn")
            .onclick = () => {

                onToggleTask(task.id);

            };

        taskDiv
            .querySelector(".delete-btn")
            .onclick = () => {

                onDeleteTask(task.id);

            };

        taskList.appendChild(taskDiv);

    }

    if (!tasks.length) {

        taskList.innerHTML =
            `<p style="text-align:center;color:#999;padding:20px;">
                No hay tareas para mostrar
            </p>`;

    }

}

export function renderStats(stats) {

    document.getElementById("stats").innerHTML =
        `Total: ${stats.total} | Completadas: ${stats.completed} | Activas: ${stats.active}`;

}