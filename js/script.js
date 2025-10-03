// Main JS file for the To-Do app
// Features: Add, Filter, Delete, Validate Input

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const filterBtn = document.getElementById('filter-btn');
    const deleteAllBtn = document.getElementById('delete-all-btn');

    let todos = [];
    let filterActive = false;

    function renderTodos() {
        todoList.innerHTML = '';
        let filteredTodos = filterActive ? todos.filter(t => !t.done) : todos;
        if (filteredTodos.length === 0) {
            todoList.innerHTML = '<tr><td colspan="4" style="text-align:center;">No task found</td></tr>';
            return;
        }
        filteredTodos.forEach((todo, idx) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${todo.text}</td>
                <td>${todo.date}</td>
                <td class="${todo.done ? 'status-done' : 'status-pending'}">${todo.done ? 'Done' : 'Pending'}</td>
                <td>
                    <button class="action-btn" onclick="markDone(${idx})">Done</button>
                    <button class="action-btn" onclick="deleteTodo(${idx})">Delete</button>
                </td>
            `;
            todoList.appendChild(tr);
        });
    }

    window.markDone = function (idx) {
        (filterActive ? todos.filter(t => !t.done) : todos)[idx].done = true;
        renderTodos();
    };

    window.deleteTodo = function (idx) {
        const arr = filterActive ? todos.filter(t => !t.done) : todos;
        const todoToDelete = arr[idx];
        todos = todos.filter(t => t !== todoToDelete);
        renderTodos();
    };

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const text = todoInput.value.trim();
        const date = dateInput.value;
        if (!text || !date) {
            alert('Please enter a task and a date!');
            return;
        }
        todos.push({
            text,
            date,
            done: false
        });
        todoInput.value = '';
        dateInput.value = '';
        renderTodos();
    });

    filterBtn.addEventListener('click', function () {
        filterActive = !filterActive;
        filterBtn.textContent = filterActive ? 'SHOW ALL' : 'FILTER';
        renderTodos();
    });

    deleteAllBtn.addEventListener('click', function () {
        if (confirm('Delete all tasks?')) {
            todos = [];
            renderTodos();
        }
    });

    renderTodos();
});