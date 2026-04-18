/**
 * Tasks — task list with CRUD, filters, drag reorder
 */

import { icons } from '../icons/index.js';
import { getTasks, saveTasks } from '../utils/store.js';
import { formatDate, isPast, isToday } from '../utils/dates.js';
import { openModal } from './modal.js';
import { showToast } from '../main.js';

let currentFilter = 'all';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function getFilteredTasks(tasks) {
  switch (currentFilter) {
    case 'active':
      return tasks.filter(t => !t.completed);
    case 'completed':
      return tasks.filter(t => t.completed);
    default:
      return tasks;
  }
}

function countByFilter(tasks) {
  return {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };
}

export function renderTasks(container, onUpdate) {
  const tasks = getTasks();
  const filtered = getFilteredTasks(tasks);
  const counts = countByFilter(tasks);

  container.innerHTML = `
    <div class="content-inner">
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="heading-xl">Tasks</h1>
          <span class="page-count">${counts.all}</span>
        </div>
        <button class="btn btn-primary" id="add-task-btn">
          ${icons.plus}
          <span>Add Task</span>
        </button>
      </div>

      <div class="task-add-bar">
        <input type="text"
          class="input input-inline"
          id="quick-add-input"
          placeholder="Add a task... press Enter"
          aria-label="Quick add a task"
        />
      </div>

      <div class="task-filters">
        ${['all', 'active', 'completed'].map(f => `
          <button class="task-filter-btn ${currentFilter === f ? 'active' : ''}" data-filter="${f}">
            ${f.charAt(0).toUpperCase() + f.slice(1)}
            <span class="task-filter-count">${counts[f]}</span>
          </button>
        `).join('')}
      </div>

      <div class="task-list" id="task-list">
        ${filtered.length === 0 ? renderEmptyState() : filtered.map(task => renderTaskItem(task)).join('')}
      </div>
    </div>
  `;

  // --- Bind Events ---

  // Quick add
  const quickInput = container.querySelector('#quick-add-input');
  quickInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && quickInput.value.trim()) {
      addTask({ title: quickInput.value.trim() });
      quickInput.value = '';
      renderTasks(container, onUpdate);
      onUpdate?.();
    }
  });

  // Add task button (opens modal with more options)
  container.querySelector('#add-task-btn').addEventListener('click', () => {
    openAddTaskModal(container, onUpdate);
  });

  // Filter buttons
  container.querySelectorAll('.task-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      renderTasks(container, onUpdate);
    });
  });

  // Task interactions
  container.querySelectorAll('.task-checkbox').forEach(cb => {
    cb.addEventListener('click', () => {
      toggleTask(cb.dataset.id);
      renderTasks(container, onUpdate);
      onUpdate?.();
    });

    cb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleTask(cb.dataset.id);
        renderTasks(container, onUpdate);
        onUpdate?.();
      }
    });
  });

  container.querySelectorAll('.task-edit-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openEditTaskModal(btn.dataset.id, container, onUpdate);
    });
  });

  container.querySelectorAll('.task-delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      deleteTask(btn.dataset.id);
      renderTasks(container, onUpdate);
      onUpdate?.();
      showToast('Task deleted');
    });
  });

  // Drag & drop
  setupDragDrop(container, onUpdate);
}

function renderTaskItem(task) {
  const dueDateHtml = task.dueDate
    ? `<span class="task-due ${isPast(task.dueDate) && !task.completed ? 'overdue' : ''}">
        ${isToday(task.dueDate) ? 'Today' : formatDate(task.dueDate)}
       </span>`
    : '';

  return `
    <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}" draggable="true">
      <div class="task-checkbox ${task.completed ? 'checked' : ''}" data-id="${task.id}" role="checkbox" aria-checked="${task.completed}" tabindex="0">
        ${icons.check}
      </div>
      <div class="task-body">
        <span class="task-title">${escapeHtml(task.title)}</span>
        <div class="task-meta">
          <span class="task-priority p${task.priority || 4}" title="Priority ${task.priority || 4}"></span>
          ${dueDateHtml}
        </div>
      </div>
      <div class="task-actions">
        <button class="task-action-btn task-edit-btn" data-id="${task.id}" aria-label="Edit task" title="Edit">
          ${icons.edit}
        </button>
        <button class="task-action-btn delete task-delete-btn" data-id="${task.id}" aria-label="Delete task" title="Delete">
          ${icons.trash}
        </button>
      </div>
    </div>
  `;
}

function renderEmptyState() {
  const messages = {
    all: { title: 'No tasks yet', desc: 'Add your first task to get started' },
    active: { title: 'All done!', desc: 'No active tasks remaining' },
    completed: { title: 'Nothing completed yet', desc: 'Complete a task to see it here' },
  };
  const msg = messages[currentFilter];

  return `
    <div class="empty-state">
      <div class="empty-state-icon">${icons.inbox}</div>
      <div class="empty-state-title">${msg.title}</div>
      <div class="empty-state-desc">${msg.desc}</div>
      <div style="margin-top: 8px;">
        <span class="empty-state-kbd">N</span>
        <span style="font-size: 12px; color: var(--text-muted); margin-left: 4px;">to add a task</span>
      </div>
    </div>
  `;
}

// --- CRUD Operations ---

function addTask({ title, priority = 4, dueDate = null }) {
  const tasks = getTasks();
  tasks.unshift({
    id: generateId(),
    title,
    priority,
    dueDate,
    completed: false,
    completedAt: null,
    createdAt: new Date().toISOString(),
  });
  saveTasks(tasks);
}

function toggleTask(id) {
  const tasks = getTasks();
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    task.completedAt = task.completed ? new Date().toISOString() : null;
    saveTasks(tasks);
  }
}

function updateTask(id, updates) {
  const tasks = getTasks();
  const idx = tasks.findIndex(t => t.id === id);
  if (idx !== -1) {
    tasks[idx] = { ...tasks[idx], ...updates };
    saveTasks(tasks);
  }
}

function deleteTask(id) {
  const tasks = getTasks().filter(t => t.id !== id);
  saveTasks(tasks);
}

// --- Modals ---

function openAddTaskModal(container, onUpdate) {
  const bodyEl = document.createElement('div');
  bodyEl.innerHTML = `
    <div class="form-field">
      <label class="form-label" for="task-title-input">Title</label>
      <input type="text" class="input" id="task-title-input" placeholder="What needs to be done?" />
    </div>
    <div class="form-row">
      <div class="form-field">
        <label class="form-label">Priority</label>
        <div class="priority-pills">
          <button class="priority-pill" data-priority="1"><span class="dot" style="background:var(--red)"></span>P1</button>
          <button class="priority-pill" data-priority="2"><span class="dot" style="background:var(--amber)"></span>P2</button>
          <button class="priority-pill" data-priority="3"><span class="dot" style="background:var(--accent)"></span>P3</button>
          <button class="priority-pill selected" data-priority="4"><span class="dot" style="background:var(--text-muted)"></span>P4</button>
        </div>
      </div>
    </div>
    <div class="form-field">
      <label class="form-label" for="task-due-input">Due Date (optional)</label>
      <input type="date" class="input" id="task-due-input" />
    </div>
  `;

  let selectedPriority = 4;
  bodyEl.querySelectorAll('.priority-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      bodyEl.querySelectorAll('.priority-pill').forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      selectedPriority = parseInt(pill.dataset.priority);
    });
  });

  const footerEl = document.createElement('div');
  footerEl.style.display = 'flex';
  footerEl.style.gap = '12px';
  footerEl.style.justifyContent = 'flex-end';
  footerEl.style.width = '100%';

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'btn btn-secondary';
  cancelBtn.textContent = 'Cancel';

  const addBtn = document.createElement('button');
  addBtn.className = 'btn btn-primary';
  addBtn.textContent = 'Add Task';

  footerEl.appendChild(cancelBtn);
  footerEl.appendChild(addBtn);

  const modal = openModal({
    title: 'New Task',
    body: bodyEl,
    footer: footerEl,
  });

  cancelBtn.addEventListener('click', () => modal.close());
  addBtn.addEventListener('click', () => {
    const title = bodyEl.querySelector('#task-title-input').value.trim();
    if (!title) return;
    const dueDate = bodyEl.querySelector('#task-due-input').value || null;
    addTask({ title, priority: selectedPriority, dueDate });
    modal.close();
    renderTasks(container, onUpdate);
    onUpdate?.();
    showToast('Task added');
  });

  // Enter key to submit
  bodyEl.querySelector('#task-title-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addBtn.click();
  });
}

function openEditTaskModal(id, container, onUpdate) {
  const tasks = getTasks();
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  const bodyEl = document.createElement('div');
  bodyEl.innerHTML = `
    <div class="form-field">
      <label class="form-label" for="edit-title-input">Title</label>
      <input type="text" class="input" id="edit-title-input" value="${escapeAttr(task.title)}" />
    </div>
    <div class="form-row">
      <div class="form-field">
        <label class="form-label">Priority</label>
        <div class="priority-pills">
          <button class="priority-pill ${task.priority === 1 ? 'selected' : ''}" data-priority="1"><span class="dot" style="background:var(--red)"></span>P1</button>
          <button class="priority-pill ${task.priority === 2 ? 'selected' : ''}" data-priority="2"><span class="dot" style="background:var(--amber)"></span>P2</button>
          <button class="priority-pill ${task.priority === 3 ? 'selected' : ''}" data-priority="3"><span class="dot" style="background:var(--accent)"></span>P3</button>
          <button class="priority-pill ${(task.priority || 4) === 4 ? 'selected' : ''}" data-priority="4"><span class="dot" style="background:var(--text-muted)"></span>P4</button>
        </div>
      </div>
    </div>
    <div class="form-field">
      <label class="form-label" for="edit-due-input">Due Date</label>
      <input type="date" class="input" id="edit-due-input" value="${task.dueDate || ''}" />
    </div>
  `;

  let selectedPriority = task.priority || 4;
  bodyEl.querySelectorAll('.priority-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      bodyEl.querySelectorAll('.priority-pill').forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
      selectedPriority = parseInt(pill.dataset.priority);
    });
  });

  const footerEl = document.createElement('div');
  footerEl.style.display = 'flex';
  footerEl.style.gap = '12px';
  footerEl.style.justifyContent = 'flex-end';
  footerEl.style.width = '100%';

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'btn btn-secondary';
  cancelBtn.textContent = 'Cancel';

  const saveBtn = document.createElement('button');
  saveBtn.className = 'btn btn-primary';
  saveBtn.textContent = 'Save';

  footerEl.appendChild(cancelBtn);
  footerEl.appendChild(saveBtn);

  const modal = openModal({
    title: 'Edit Task',
    body: bodyEl,
    footer: footerEl,
  });

  cancelBtn.addEventListener('click', () => modal.close());
  saveBtn.addEventListener('click', () => {
    const title = bodyEl.querySelector('#edit-title-input').value.trim();
    if (!title) return;
    const dueDate = bodyEl.querySelector('#edit-due-input').value || null;
    updateTask(id, { title, priority: selectedPriority, dueDate });
    modal.close();
    renderTasks(container, onUpdate);
    onUpdate?.();
    showToast('Task updated');
  });

  bodyEl.querySelector('#edit-title-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') saveBtn.click();
  });
}

// --- Drag & Drop ---

function setupDragDrop(container, onUpdate) {
  const taskList = container.querySelector('#task-list');
  if (!taskList) return;

  let draggedId = null;

  taskList.addEventListener('dragstart', (e) => {
    const item = e.target.closest('.task-item');
    if (!item) return;
    draggedId = item.dataset.id;
    item.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  });

  taskList.addEventListener('dragend', (e) => {
    const item = e.target.closest('.task-item');
    if (item) item.classList.remove('dragging');
    taskList.querySelectorAll('.task-item').forEach(el => el.classList.remove('drag-over'));
  });

  taskList.addEventListener('dragover', (e) => {
    e.preventDefault();
    const item = e.target.closest('.task-item');
    if (!item || item.dataset.id === draggedId) return;
    
    taskList.querySelectorAll('.task-item').forEach(el => el.classList.remove('drag-over'));
    item.classList.add('drag-over');
  });

  taskList.addEventListener('drop', (e) => {
    e.preventDefault();
    const targetItem = e.target.closest('.task-item');
    if (!targetItem || !draggedId) return;

    const targetId = targetItem.dataset.id;
    if (draggedId === targetId) return;

    const tasks = getTasks();
    const dragIdx = tasks.findIndex(t => t.id === draggedId);
    const targetIdx = tasks.findIndex(t => t.id === targetId);
    
    if (dragIdx !== -1 && targetIdx !== -1) {
      const [dragged] = tasks.splice(dragIdx, 1);
      tasks.splice(targetIdx, 0, dragged);
      saveTasks(tasks);
      renderTasks(container, onUpdate);
      onUpdate?.();
    }

    draggedId = null;
  });
}

// --- Helpers ---

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str) {
  return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Public API for other components
export function getActiveTasks() {
  return getTasks().filter(t => !t.completed);
}
