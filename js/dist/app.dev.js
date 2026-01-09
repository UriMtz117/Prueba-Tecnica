"use strict";

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(source, true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(source).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

// Selección de elementos del DOM
var todoForm = document.getElementById('todo-form');
var todoInput = document.getElementById('todo-input');
var todoList = document.getElementById('todo-list');
var taskCount = document.getElementById('task-count');
var filterBtns = document.querySelectorAll('.filter-btn'); // Estado de la aplicación

var tasks = JSON.parse(localStorage.getItem('tasks')) || [];
var currentFilter = 'all'; // Función para guardar en LocalStorage

var saveToLocalStorage = function saveToLocalStorage() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}; // Función para renderizar las tareas


var renderTasks = function renderTasks() {
  todoList.innerHTML = ''; // Filtrar tareas según el estado actual

  var filteredTasks = tasks.filter(function (task) {
    if (currentFilter === 'pending') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });
  filteredTasks.forEach(function (task, index) {
    var li = document.createElement('li');
    li.className = "todo-item ".concat(task.completed ? 'completed' : '');
    li.innerHTML = "\n            <span class=\"todo-text\">".concat(task.text, "</span>\n            <button class=\"delete-btn\" data-index=\"").concat(index, "\">Eliminar</button>\n        "); // Evento para marcar como completada

    li.querySelector('.todo-text').addEventListener('click', function () {
      return toggleTask(task.id);
    }); // Evento para eliminar (con confirmación opcional)

    li.querySelector('.delete-btn').addEventListener('click', function () {
      return deleteTask(task.id);
    });
    todoList.appendChild(li);
  });
  updateCounter();
}; // Función para agregar tarea


var addTask = function addTask(e) {
  e.preventDefault();
  var text = todoInput.value.trim();

  if (text === '') {
    alert('Por favor, escribe una tarea.');
    return;
  }

  var newTask = {
    id: Date.now(),
    text: text,
    completed: false
  };
  tasks.push(newTask);
  todoInput.value = '';
  saveToLocalStorage();
  renderTasks();
}; // Función para cambiar estado de tarea


var toggleTask = function toggleTask(id) {
  tasks = tasks.map(function (task) {
    return task.id === id ? _objectSpread({}, task, {
      completed: !task.completed
    }) : task;
  });
  saveToLocalStorage();
  renderTasks();
}; // Función para eliminar tarea


var deleteTask = function deleteTask(id) {
  if (confirm('¿Estás seguro de eliminar esta tarea?')) {
    tasks = tasks.filter(function (task) {
      return task.id !== id;
    });
    saveToLocalStorage();
    renderTasks();
  }
}; // Función para actualizar el contador


var updateCounter = function updateCounter() {
  var pending = tasks.filter(function (t) {
    return !t.completed;
  }).length;
  taskCount.innerText = "Tareas pendientes: ".concat(pending);
}; // Manejo de filtros


filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterBtns.forEach(function (b) {
      return b.classList.remove('active');
    });
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
}); // Event Listeners iniciales

todoForm.addEventListener('submit', addTask); // Carga inicial

renderTasks();
//# sourceMappingURL=app.dev.js.map
