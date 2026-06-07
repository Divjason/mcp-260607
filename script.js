const input = document.getElementById("input");
const addButton = document.getElementById("add");
const list = document.getElementById("list");
const taskCount = document.getElementById("task-count");
const clearCompletedButton = document.getElementById("clear-completed");

const STORAGE_KEY = "todoListItems";

function addtodolist() {
    const value = input.value.trim();
    if (!value) return;

    const newItem = createTodoItem(value);
    list.appendChild(newItem);
    input.value = "";
    input.focus();
    updateTaskCount();
    saveTodos();
}

function createTodoItem(text, completed = false) {
    const li = document.createElement("li");
    li.className = "todo-item" + (completed ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = completed;
    checkbox.addEventListener("change", () => {
        li.classList.toggle("completed", checkbox.checked);
        updateTaskCount();
        saveTodos();
    });

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "삭제";
    deleteButton.addEventListener("click", () => {
        li.remove();
        updateTaskCount();
        saveTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    return li;
}

function updateTaskCount() {
    const activeItems = list.querySelectorAll(".todo-item:not(.completed)").length;
    taskCount.textContent = `${activeItems}개의 할 일`;
}

function saveTodos() {
    const items = [...list.querySelectorAll(".todo-item")].map((item) => ({
        text: item.querySelector(".todo-text").textContent,
        completed: item.classList.contains("completed"),
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function loadTodos() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    try {
        const items = JSON.parse(saved);
        items.forEach(({ text, completed }) => {
            list.appendChild(createTodoItem(text, completed));
        });
        updateTaskCount();
    } catch {
        localStorage.removeItem(STORAGE_KEY);
    }
}

function clearCompleted() {
    list.querySelectorAll(".todo-item.completed").forEach((item) => item.remove());
    updateTaskCount();
    saveTodos();
}

addButton.addEventListener("click", addtodolist);

input.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        addtodolist();
    }
});

clearCompletedButton.addEventListener("click", clearCompleted);

loadTodos();
