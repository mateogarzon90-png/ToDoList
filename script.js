// ========================================
// GESTIÓN DEL ESTADO Y ALMACENAMIENTO
// ========================================

let tasks = [];

// Cargar tareas desde localStorage al iniciar
function loadTasksFromStorage() {
    const storedTasks = localStorage.getItem('todoTasks');
    if (storedTasks) {
        try {
            tasks = JSON.parse(storedTasks);
            // Asegurar que cada tarea tenga un ID único
            tasks = tasks.map((task, index) => ({
                id: task.id || Date.now() + index,
                text: task.text || '',
                completed: task.completed || false
            }));
        } catch (error) {
            console.error('Error al cargar tareas:', error);
            tasks = [];
        }
    }
}

// Guardar tareas en localStorage
function saveTasksToStorage() {
    try {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error al guardar tareas:', error);
    }
}

// ========================================
// ELEMENTOS DEL DOM
// ========================================

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const totalTasksEl = document.getElementById('totalTasks');
const pendingTasksEl = document.getElementById('pendingTasks');
const completedTasksEl = document.getElementById('completedTasks');

// ========================================
// FUNCIONES DE ACTUALIZACIÓN DE ESTADÍSTICAS
// ========================================

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    totalTasksEl.textContent = total;
    pendingTasksEl.textContent = pending;
    completedTasksEl.textContent = completed;
}

function updateEmptyState() {
    if (tasks.length === 0) {
        emptyState.classList.add('active');
        taskList.style.display = 'none';
    } else {
        emptyState.classList.remove('active');
        taskList.style.display = 'flex';
    }
}

// ========================================
// FUNCIONES DE GESTIÓN DE TAREAS
// ========================================

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        // Efecto visual de error
        taskInput.style.borderColor = 'var(--danger-color)';
        setTimeout(() => {
            taskInput.style.borderColor = '';
        }, 500);
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasksToStorage();
    taskInput.value = '';
    renderTasks();
    updateStats();
    updateEmptyState();
}

function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    saveTasksToStorage();
    renderTasks();
    updateStats();
    updateEmptyState();
}

function toggleTaskComplete(taskId) {
    const task = tasks.find(task => task.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
}

function editTask(taskId, newText) {
    const task = tasks.find(task => task.id === taskId);
    if (task && newText.trim() !== '') {
        task.text = newText.trim();
        saveTasksToStorage();
        renderTasks();
    }
}

function clearCompletedTasks() {
    const completedCount = tasks.filter(task => task.completed).length;
    
    if (completedCount === 0) {
        return;
    }

    if (confirm(`¿Estás seguro de eliminar ${completedCount} tarea(s) completada(s)?`)) {
        tasks = tasks.filter(task => !task.completed);
        saveTasksToStorage();
        renderTasks();
        updateStats();
        updateEmptyState();
    }
}

// ========================================
// RENDERIZADO DE TAREAS
// ========================================

function renderTasks() {
    // Limpiar la lista actual
    taskList.innerHTML = '';

    // Renderizar cada tarea
    tasks.forEach(task => {
        const taskItem = createTaskElement(task);
        taskList.appendChild(taskItem);
    });
}

function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.dataset.taskId = task.id;

    // Checkbox personalizado
    const checkbox = document.createElement('div');
    checkbox.className = 'task-checkbox';
    checkbox.setAttribute('role', 'checkbox');
    checkbox.setAttribute('aria-checked', task.completed);
    checkbox.addEventListener('click', () => toggleTaskComplete(task.id));

    // Texto de la tarea
    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = task.text;

    // Contenedor de acciones
    const actions = document.createElement('div');
    actions.className = 'task-actions';

    // Botón de editar
    const editBtn = document.createElement('button');
    editBtn.className = 'task-btn edit-btn';
    editBtn.innerHTML = '✏️';
    editBtn.setAttribute('aria-label', 'Editar tarea');
    editBtn.addEventListener('click', () => enableEditMode(li, task));

    // Botón de eliminar
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'task-btn delete-btn';
    deleteBtn.innerHTML = '🗑️';
    deleteBtn.setAttribute('aria-label', 'Eliminar tarea');
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    // Ensamblar el elemento
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    
    li.appendChild(checkbox);
    li.appendChild(taskText);
    li.appendChild(actions);

    return li;
}

// ========================================
// MODO DE EDICIÓN
// ========================================

function enableEditMode(taskItem, task) {
    const taskText = taskItem.querySelector('.task-text');
    const actions = taskItem.querySelector('.task-actions');

    // Crear input de edición
    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'task-edit-input';
    editInput.value = task.text;
    editInput.maxLength = 150;

    // Reemplazar texto por input
    taskItem.replaceChild(editInput, taskText);
    editInput.focus();
    editInput.select();

    // Limpiar acciones actuales
    actions.innerHTML = '';

    // Botón guardar
    const saveBtn = document.createElement('button');
    saveBtn.className = 'task-btn save-btn';
    saveBtn.innerHTML = '✓';
    saveBtn.setAttribute('aria-label', 'Guardar cambios');
    saveBtn.addEventListener('click', () => saveEdit(task.id, editInput.value));

    // Botón cancelar
    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'task-btn cancel-btn';
    cancelBtn.innerHTML = '✕';
    cancelBtn.setAttribute('aria-label', 'Cancelar edición');
    cancelBtn.addEventListener('click', () => renderTasks());

    actions.appendChild(saveBtn);
    actions.appendChild(cancelBtn);

    // Guardar con Enter
    editInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveEdit(task.id, editInput.value);
        }
    });

    // Cancelar con Escape
    editInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            renderTasks();
        }
    });
}

function saveEdit(taskId, newText) {
    if (newText.trim() !== '') {
        editTask(taskId, newText);
    } else {
        renderTasks();
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

// Añadir tarea con botón
addTaskBtn.addEventListener('click', addTask);

// Añadir tarea con Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Limpiar tareas completadas
clearCompletedBtn.addEventListener('click', clearCompletedTasks);

// ========================================
// INICIALIZACIÓN
// ========================================

function init() {
    loadTasksFromStorage();
    renderTasks();
    updateStats();
    updateEmptyState();
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);