/**
 * Sidebar — navigation + stats + data management
 */

import { icons } from '../icons/index.js';
import { getTasks, getTodayStats, getStreak } from '../utils/store.js';

const NAV_ITEMS = [
  { id: 'tasks', label: 'Tasks', icon: 'checkCircle', shortcut: '1' },
  { id: 'reminders', label: 'Reminders', icon: 'bell', shortcut: '2' },
  { id: 'focus', label: 'Focus', icon: 'target', shortcut: '3' },
];

export function renderSidebar(container, activeView, onNavigate, callbacks = {}) {
  const tasks = getTasks();
  const todayStats = getTodayStats();
  const streak = getStreak();
  const completedToday = tasks.filter(t => {
    if (!t.completed || !t.completedAt) return false;
    const d = new Date(t.completedAt);
    const n = new Date();
    return d.getDate() === n.getDate() && d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
  }).length;

  container.innerHTML = `
    <div class="sidebar-header">
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">R</div>
        <span class="sidebar-logo-text">Rem</span>
      </div>
    </div>

    <nav class="sidebar-nav">
      <div class="sidebar-section-label">Navigate</div>
      ${NAV_ITEMS.map(item => `
        <div class="sidebar-item ${activeView === item.id ? 'active' : ''}" data-view="${item.id}" role="button" tabindex="0" aria-label="Go to ${item.label}">
          <span class="sidebar-item-icon">${icons[item.icon]}</span>
          <span>${item.label}</span>
          <span class="sidebar-item-shortcut">${item.shortcut}</span>
        </div>
      `).join('')}

      <div class="sidebar-section-label" style="margin-top: 8px;">Data</div>
      <div class="sidebar-item" id="sidebar-export-btn" role="button" tabindex="0" aria-label="Export data">
        <span class="sidebar-item-icon">${icons.download}</span>
        <span>Export</span>
        <span class="sidebar-item-shortcut">⌘E</span>
      </div>
      <div class="sidebar-item" id="sidebar-import-btn" role="button" tabindex="0" aria-label="Import data">
        <span class="sidebar-item-icon">${icons.upload}</span>
        <span>Import</span>
      </div>
    </nav>

    <div class="sidebar-stats">
      <div class="sidebar-stat">
        <span class="sidebar-stat-label">Done today</span>
        <span class="sidebar-stat-value">${completedToday}</span>
      </div>
      <div class="sidebar-stat">
        <span class="sidebar-stat-label">Focus today</span>
        <span class="sidebar-stat-value">${todayStats.focusMinutes}m</span>
      </div>
      <div class="sidebar-stat">
        <span class="sidebar-stat-label">Streak</span>
        <span class="sidebar-stat-value">${streak}d</span>
      </div>
    </div>
  `;

  // Bind navigation clicks
  container.querySelectorAll('.sidebar-item[data-view]').forEach(item => {
    item.addEventListener('click', () => {
      const view = item.dataset.view;
      onNavigate(view);
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const view = item.dataset.view;
        onNavigate(view);
      }
    });
  });

  // Bind export/import
  const exportBtn = container.querySelector('#sidebar-export-btn');
  if (exportBtn && callbacks.onExport) {
    exportBtn.addEventListener('click', callbacks.onExport);
  }

  const importBtn = container.querySelector('#sidebar-import-btn');
  if (importBtn && callbacks.onImport) {
    importBtn.addEventListener('click', callbacks.onImport);
  }
}

export function renderMobileNav(container, activeView, onNavigate) {
  container.innerHTML = `
    <div class="mobile-nav-items">
      ${NAV_ITEMS.map(item => `
        <div class="mobile-nav-item ${activeView === item.id ? 'active' : ''}" data-view="${item.id}" role="button" tabindex="0">
          ${icons[item.icon]}
          <span>${item.label}</span>
        </div>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('.mobile-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      onNavigate(item.dataset.view);
    });
  });
}
