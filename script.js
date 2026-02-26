const input = document.getElementById("todo-input");
const datetimeInput = document.getElementById("datetime-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
const themeToggle = document.getElementById("theme-toggle");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let theme = localStorage.getItem("theme") || "dark";

document.addEventListener("DOMContentLoaded", () => {
    applyTheme(theme);
    renderTodos();
});

/* =========================
   THEME TOGGLE
========================= */
themeToggle.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", theme);
    applyTheme(theme);
});

function applyTheme(mode) {
    document.body.classList.toggle("light", mode === "light");
    themeToggle.textContent = mode === "dark" ? "🌙" : "☀️";
}

/* =========================
   ADD TASK
========================= */
addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", e => {
    if (e.key === "Enter") addTodo();
});

function addTodo() {
    const text = input.value.trim();
    const datetime = datetimeInput.value;

    if (!text) return;

    todos.push({
        id: Date.now(),
        text,
        datetime,
        completed: false
    });

    saveAndRender();
    input.value = "";
    datetimeInput.value = "";
}

/* =========================
   RENDER TASKS
========================= */
function renderTodos() {
    list.innerHTML = "";

    todos.forEach(todo => {
        const li = document.createElement("li");
        if (todo.completed) li.classList.add("completed");

        const top = document.createElement("div");
        top.className = "task-top";

        const info = document.createElement("div");
        info.className = "task-info";

        /* TEXT */
        const span = document.createElement("span");
        span.textContent = todo.text;

        span.addEventListener("click", () => {
            todo.completed = !todo.completed;
            saveAndRender();
        });

        /* DATETIME */
        const date = document.createElement("small");
        if (todo.datetime) {
            date.textContent = new Date(todo.datetime).toLocaleString();
        }

        info.appendChild(span);
        info.appendChild(date);

        /* ACTIONS */
        const actions = document.createElement("div");
        actions.className = "actions";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "small-btn";
        editBtn.onclick = () => editTodo(todo.id);

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "small-btn";
        delBtn.onclick = () => deleteTodo(todo.id);

        actions.append(editBtn, delBtn);

        top.append(info, actions);
        li.appendChild(top);
        list.appendChild(li);
    });
}

/* =========================
   EDIT TASK (TEXT + DATE/TIME)
========================= */
function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    // Fill input fields with existing values
    input.value = todo.text;
    datetimeInput.value = todo.datetime || "";

    // Remove old task temporarily
    todos = todos.filter(t => t.id !== id);

    // Change Add button to Save
    addBtn.textContent = "Save";

    addBtn.onclick = function () {
        const newText = input.value.trim();
        const newDatetime = datetimeInput.value;

        if (!newText) return;

        todos.push({
            id: id,
            text: newText,
            datetime: newDatetime,
            completed: todo.completed
        });

        addBtn.textContent = "Add";
        addBtn.onclick = addTodo;

        input.value = "";
        datetimeInput.value = "";

        saveAndRender();
    };
}

/* =========================
   DELETE
========================= */
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveAndRender();
}

/* =========================
   STORAGE
========================= */
function saveAndRender() {
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
}