// ===== STATE =====
let tasks = JSON.parse(localStorage.getItem('taskly-tasks') || '[]');
let filter = 'all';

// ===== DOM REFS =====
const taskInput  = document.getElementById('taskInput');
const addBtn     = document.getElementById('addBtn');
const taskList   = document.getElementById('taskList');
const countEl    = document.getElementById('count');
const clearBtn   = document.getElementById('clearDone');
const emptyEl    = document.getElementById('empty');
const filterBtns = document.querySelectorAll('.filter-btn');

// ===== SAVE =====
function save() {
  localStorage.setItem('taskly-tasks', JSON.stringify(tasks));
}

// ===== RENDER =====
function render() {
  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'done')   return t.done;
    return true;
  });

  taskList.innerHTML = '';

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : '');

    const box = document.createElement('div');
    box.className = 'checkbox' + (task.done ? ' checked' : '');
    box.addEventListener('click', () => toggleTask(task.id));

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = '×';
    del.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(box);
    li.appendChild(text);
    li.appendChild(del);
    taskList.appendChild(li);
  });

  // Update count
  const activeCount = tasks.filter(t => !t.done).length;
  countEl.textContent = activeCount === 1 ? '1 left' : `${activeCount} left`;

  // Show/hide empty state
  emptyEl.classList.toggle('visible', filtered.length === 0);
}

// ===== ACTIONS =====
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.unshift({ id: Date.now(), text, done: false });
  taskInput.value = '';
  save();
  render();
  taskInput.focus();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.done = !task.done;
  save();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

function clearDone() {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
}

// ===== EVENTS =====
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

clearBtn.addEventListener('click', clearDone);

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

// ===== INIT =====
render();