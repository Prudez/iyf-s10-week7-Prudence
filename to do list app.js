let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = localStorage.getItem("filter") || "all";

const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const count = document.getElementById("count");
const addBtn = document.getElementById("addBtn");

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("filter", filter);
}

function addTask() {
    const text = input.value.trim();
    if (!text) return;

    tasks.push({
        id: Date.now(),
        text,
        completed: false
    });

    input.value = "";
    save();
    render();
}

function toggleTask(id) {
    tasks = tasks.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
    );
    save();
    render();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    save();
    render();
}

function setFilter(value) {
    filter = value;
    save();
    render();
}

function clearCompleted() {
    tasks = tasks.filter(t => !t.completed);
    save();
    render();
}

function editTask(id, newText) {
    tasks = tasks.map(t =>
        t.id === id ? { ...t, text: newText } : t
    );
    save();
    render();
}

function render() {
    list.innerHTML = "";

    let filtered = tasks;

    if (filter === "active") {
        filtered = tasks.filter(t => !t.completed);
    } else if (filter === "completed") {
        filtered = tasks.filter(t => t.completed);
    }

    filtered.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        const span = document.createElement("span");
        span.textContent = task.text;

        span.onclick = () => toggleTask(task.id);

        span.ondblclick = () => {
            const editInput = document.createElement("input");
            editInput.value = task.text;

            editInput.onkeydown = (e) => {
                if (e.key === "Enter") editTask(task.id, editInput.value);
                if (e.key === "Escape") render();
            };

            li.innerHTML = "";
            li.appendChild(editInput);
            editInput.focus();
        };

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete-btn";
        del.onclick = (e) => {
            e.stopPropagation();
            deleteTask(task.id);
        };

        li.appendChild(span);
        li.appendChild(del);

        list.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    const remaining = tasks.filter(t => !t.completed).length;
    count.textContent = `${remaining} items left`;
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});

render();