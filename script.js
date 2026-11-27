const input = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");

let tasks = [];

function updateTaskCount() {
    let remaining = tasks.filter(task => !task.completed).length;
    taskCount.textContent = `${remaining} tasks are pending`;
}

function addTask() {
    const text = input.value;

    if (text.trim() === "") return;

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    input.value = "";
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        let newEl = document.createElement("li");

        if (task.completed === true) {
            newEl.classList.add("completed");
        }

        newEl.textContent = task.text;
        taskList.appendChild(newEl);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "❌";
        newEl.appendChild(deleteBtn);

        deleteBtn.addEventListener("click", (event) => {
            event.stopPropagation();

            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            renderTasks();
        });

        newEl.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });
    });

    updateTaskCount();
}

addBtn.addEventListener("click", () => {
    addTask();
});

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});


function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}

loadTasks();
renderTasks();