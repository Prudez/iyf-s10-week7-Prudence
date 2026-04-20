export function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function formatText(text) {
    return text.trim();
}


const KEY = "todos_app";

export function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
}

export function load() {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
}


import { save, load } from "./storage.js";
import { generateId } from "./utils.js";

export let state = {
    todos: load()
};

export function setState(newState) {
    state = { ...state, ...newState };
    save(state.todos);
}


export function addTodo(text) {
    const newTodo = {
        id: generateId(),
        text,
        completed: false
    };

    setState({
        todos: [...state.todos, newTodo]
    });
}

export function toggleTodo(id) {
    setState({
        todos: state.todos.map(todo =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
        )
    });
}

export function deleteTodo(id) {
    setState({
        todos: state.todos.filter(todo => todo.id !== id)
    });
}


import { state, toggleTodo, deleteTodo } from "./state.js";

export function render() {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    state.todos.forEach(todo => {
        const li = document.createElement("li");

        li.textContent = todo.text;

        if (todo.completed) {
            li.style.textDecoration = "line-through";
        }

        li.addEventListener("click", () => toggleTodo(todo.id));

        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.onclick = (e) => {
            e.stopPropagation();
            deleteTodo(todo.id);
            render();
        };

        li.appendChild(delBtn);
        list.appendChild(li);
    });
}


import { addTodo, state } from "./state.js";
import { render } from "./ui.js";

const input = document.getElementById("todo-input");
const button = document.getElementById("add-btn");

button.addEventListener("click", () => {
    if (!input.value.trim()) return;

    addTodo(input.value);
    input.value = "";

    render();
});

render();


