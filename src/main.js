/**
 * Rem — Main entry point
 * Router, keyboard shortcuts, initialization
 */

import './style.css';
import { renderSidebar, renderMobileNav } from './components/sidebar.js';
import { renderTasks } from './components/tasks.js';
import { renderReminders, cleanupReminders, handleReminderDue } from './components/reminders.js';
import { renderPomodoro, cleanupPomodoro, toggleTimer } from './components/pomodoro.js';
import { startReminderChecker } from './utils/notifications.js';
import { getReminders, exportData, importData } from './utils/store.js';
import { icons } from './icons/index.js';

// --- State ---
let currentView = 'tasks';

// --- DOM ---
const sidebar = document.getElementById('sidebar');
const content = document.getElementById('content');

// Create mobile menu button
const mobileMenuBtn = document.createElement('button');
mobileMenuBtn.className = 'mobile-menu-btn';
mobileMenuBtn.id = 'mobile-menu-btn';
mobileMenuBtn.setAttribute('aria-label', 'Open navigation menu');
mobileMenuBtn.innerHTML = icons.menu;
document.body.appendChild(mobileMenuBtn);

mobileMenuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

// Create mobile nav
const mobileNav = document.createElement('nav');
mobileNav.className = 'mobile-nav';
mobileNav.id = 'mobile-nav';
document.body.appendChild(mobileNav);

// Create toast container
const toastContainer = document.createElement('div');
toastContainer.className = 'toast-container';
toastContainer.id = 'toast-container';
document.body.appendChild(toastContainer);

// Hidden file input for import
const fileInput = document.createElement('input');
fileInput.type = 'file';
fileInput.accept = '.json';
fileInput.style.display = 'none';
fileInput.id = 'import-file-input';
document.body.appendChild(fileInput);

fileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (ev) => {
    const success = importData(ev.target.result);
    if (success) {
      showToast('Data imported successfully');
      render();
    } else {
      showToast('Import failed — invalid file');
    }
    fileInput.value = ''; // Reset for re-import
  };
  reader.readAsText(file);
});

// --- Sidebar callbacks ---
const sidebarCallbacks = {
  onExport: downloadExport,
  onImport: () => fileInput.click(),
};

// --- Router ---
function navigate(view) {
  if (view === currentView) return;

  // Cleanup previous view
  if (currentView === 'reminders') cleanupReminders();
  if (currentView === 'focus') cleanupPomodoro();

  currentView = view;
  window.location.hash = view;
  render();

  // Close mobile sidebar on navigate
  sidebar.classList.remove('open');
}

function render() {
  // Sidebar
  renderSidebar(sidebar, currentView, navigate, sidebarCallbacks);
  renderMobileNav(mobileNav, currentView, navigate);

  // Content
  switch (currentView) {
    case 'tasks':
      renderTasks(content, () => renderSidebar(sidebar, currentView, navigate, sidebarCallbacks));
      break;
    case 'reminders':
      renderReminders(content, () => renderSidebar(sidebar, currentView, navigate, sidebarCallbacks));
      break;
    case 'focus':
      renderPomodoro(content, () => renderSidebar(sidebar, currentView, navigate, sidebarCallbacks));
      break;
  }

  // Reset page title when not in timer
  if (currentView !== 'focus') {
    document.title = 'Rem — Focus. Remember. Ship.';
  }
}

// --- Keyboard Shortcuts ---
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Don't fire shortcuts when typing in inputs
    const tag = e.target.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    // If a modal is open, only handle Escape
    const modal = document.getElementById('active-modal');
    if (modal) {
      if (e.key === 'Escape') {
        modal.remove();
      }
      return;
    }

    switch (e.key) {
      case '1':
        navigate('tasks');
        break;
      case '2':
        navigate('reminders');
        break;
      case '3':
        navigate('focus');
        break;
      case ' ':
        if (currentView === 'focus') {
          e.preventDefault();
          toggleTimer(content, () => renderSidebar(sidebar, currentView, navigate, sidebarCallbacks));
        }
        break;
      case 'n':
      case 'N':
        e.preventDefault();
        if (currentView === 'tasks') {
          const addBtn = content.querySelector('#add-task-btn');
          if (addBtn) addBtn.click();
        } else if (currentView === 'reminders') {
          const addBtn = content.querySelector('#add-reminder-btn');
          if (addBtn) addBtn.click();
        }
        break;
      case 'e':
      case 'E':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          downloadExport();
        }
        break;
      case 'Escape':
        // Close mobile sidebar if open
        sidebar.classList.remove('open');
        break;
    }
  });
}

// --- Toast Notifications ---
export function showToast(message, duration = 3000) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span>${icons.checkCircle}</span>
    <span>${message}</span>
  `;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 200);
  }, duration);
}

// --- Data Export/Import ---
function downloadExport() {
  const data = exportData();
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rem-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported');
}

// --- Initialize ---
function init() {
  // Read hash for initial view
  const hash = window.location.hash.replace('#', '');
  if (['tasks', 'reminders', 'focus'].includes(hash)) {
    currentView = hash;
  }

  // Render
  render();

  // Keyboard shortcuts
  setupKeyboardShortcuts();

  // Start reminder checker
  startReminderChecker(getReminders, handleReminderDue);

  // Listen for hash changes
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (['tasks', 'reminders', 'focus'].includes(hash) && hash !== currentView) {
      currentView = hash;
      render();
    }
  });

  // Close sidebar on mobile when clicking content
  content.addEventListener('click', () => {
    sidebar.classList.remove('open');
  });
}

// Boot
init();
