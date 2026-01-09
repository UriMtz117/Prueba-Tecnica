// Selección de elementos del DOM
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const taskCount = document.getElementById('task-count');
const filterBtns = document.querySelectorAll('.filter-btn');

// Estado de la aplicación
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Función para guardar en LocalStorage
const saveToLocalStorage = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
};

// Función para renderizar las tareas
const renderTasks = () => {
    todoList.innerHTML = '';
    
    // Filtrar tareas según el estado actual
    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'pending') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <span class="todo-text">${task.text}</span>
            <button class="delete-btn" data-index="${index}">Eliminar</button>
        `;

        // Evento para marcar como completada
        li.querySelector('.todo-text').addEventListener('click', () => toggleTask(task.id));
        
        // Evento para eliminar (con confirmación opcional)
        li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));

        todoList.appendChild(li);
    });

    updateCounter();
};

// Función para agregar tarea
const addTask = (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();

    if (text === '') {
        alert('Por favor, escribe una tarea.');
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);
    todoInput.value = '';
    saveToLocalStorage();
    renderTasks();
};

// Función para cambiar estado de tarea
const toggleTask = (id) => {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveToLocalStorage();
    renderTasks();
};

// Función para eliminar tarea
const deleteTask = (id) => {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
        tasks = tasks.filter(task => task.id !== id);
        saveToLocalStorage();
        renderTasks();
    }
};

// Función para actualizar el contador
const updateCounter = () => {
    const pending = tasks.filter(t => !t.completed).length;
    taskCount.innerText = `Tareas pendientes: ${pending}`;
};

// Manejo de filtros
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

// Event Listeners iniciales
todoForm.addEventListener('submit', addTask);

// Carga inicial
renderTasks();