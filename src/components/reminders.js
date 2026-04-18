/**
 * Reminders — reminder list with countdown, notifications, snooze
 */

import { icons } from '../icons/index.js';
import { getReminders, saveReminders } from '../utils/store.js';
import { formatDateTime, relativeTime, isPast, toInputDatetime } from '../utils/dates.js';
import { requestPermission, showNotification } from '../utils/notifications.js';
import { openModal } from './modal.js';
import { showToast } from '../main.js';

let countdownInterval = null;

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

export function renderReminders(container, onUpdate) {
  const reminders = getReminders().sort((a, b) => {
    // Dismissed last, then by datetime ascending
    if (a.dismissed && !b.dismissed) return 1;
    if (!a.dismissed && b.dismissed) return -1;
    return new Date(a.datetime) - new Date(b.datetime);
  });

  const upcoming = reminders.filter(r => !r.dismissed && !isPast(r.datetime)).length;
  const overdue = reminders.filter(r => !r.dismissed && isPast(r.datetime)).length;

  container.innerHTML = `
    <div class="content-inner">
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="heading-xl">Reminders</h1>
          <span class="page-count">${reminders.length}</span>
        </div>
        <button class="btn btn-primary" id="add-reminder-btn">
          ${icons.plus}
          <span>Add Reminder</span>
        </button>
      </div>

      <div class="reminder-list" id="reminder-list">
        ${reminders.length === 0 ? renderEmptyState() : reminders.map(r => renderReminderCard(r)).join('')}
      </div>
    </div>
  `;

  // --- Bind Events ---

  container.querySelector('#add-reminder-btn').addEventListener('click', () => {
    openAddReminderModal(container, onUpdate);
  });

  container.querySelectorAll('.reminder-dismiss-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      dismissReminder(btn.dataset.id);
      renderReminders(container, onUpdate);
      onUpdate?.();
      showToast('Reminder dismissed');
    });
  });

  container.querySelectorAll('.reminder-delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      deleteReminder(btn.dataset.id);
      renderReminders(container, onUpdate);
      onUpdate?.();
      showToast('Reminder deleted');
    });
  });

  container.querySelectorAll('.reminder-snooze-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      snoozeReminder(btn.dataset.id, parseInt(btn.dataset.minutes));
      renderReminders(container, onUpdate);
      onUpdate?.();
      showToast(`Snoozed for ${btn.textContent.trim()}`);
    });
  });

  // Start countdown refresh
  startCountdownRefresh(container, onUpdate);
}

function renderReminderCard(reminder) {
  const overdue = !reminder.dismissed && isPast(reminder.datetime);
  const dismissed = reminder.dismissed;
  const status = dismissed ? 'dismissed' : overdue ? 'overdue' : 'upcoming';

  return `
    <div class="reminder-card" data-id="${reminder.id}">
      <div class="reminder-indicator ${status}"></div>
      <div class="reminder-body">
        <div class="reminder-title" ${dismissed ? 'style="text-decoration: line-through; color: var(--text-muted);"' : ''}>
          ${escapeHtml(reminder.title)}
        </div>
        <div class="reminder-time">
          <span>${formatDateTime(reminder.datetime)}</span>
          ${!dismissed ? `
            <span class="reminder-countdown ${overdue ? 'overdue' : ''}" data-time="${reminder.datetime}">
              ${relativeTime(reminder.datetime)}
            </span>
          ` : ''}
        </div>
        ${!dismissed ? `
          <div class="reminder-actions">
            <button class="reminder-snooze-btn" data-id="${reminder.id}" data-minutes="15">+15m</button>
            <button class="reminder-snooze-btn" data-id="${reminder.id}" data-minutes="60">+1h</button>
            <button class="reminder-snooze-btn" data-id="${reminder.id}" data-minutes="1440">+1d</button>
          </div>
        ` : ''}
      </div>
      <div class="reminder-card-actions">
        ${!dismissed ? `
          <button class="btn-icon reminder-dismiss-btn" data-id="${reminder.id}" aria-label="Dismiss reminder" title="Dismiss">
            ${icons.checkCircle}
          </button>
        ` : ''}
        <button class="btn-icon btn-danger reminder-delete-btn" data-id="${reminder.id}" aria-label="Delete reminder" title="Delete">
          ${icons.trash}
        </button>
      </div>
    </div>
  `;
}

function renderEmptyState() {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">${icons.bell}</div>
      <div class="empty-state-title">No reminders</div>
      <div class="empty-state-desc">Set a reminder so you never forget what matters.</div>
      <div style="margin-top: 8px;">
        <span class="empty-state-kbd">N</span>
        <span style="font-size: 12px; color: var(--text-muted); margin-left: 4px;">to add a reminder</span>
      </div>
    </div>
  `;
}

// --- CRUD ---

function addReminder({ title, datetime }) {
  const reminders = getReminders();
  reminders.push({
    id: generateId(),
    title,
    datetime,
    dismissed: false,
    createdAt: new Date().toISOString(),
  });
  saveReminders(reminders);

  // Request notification permission
  requestPermission();
}

function dismissReminder(id) {
  const reminders = getReminders();
  const r = reminders.find(r => r.id === id);
  if (r) {
    r.dismissed = true;
    saveReminders(reminders);
  }
}

function deleteReminder(id) {
  const reminders = getReminders().filter(r => r.id !== id);
  saveReminders(reminders);
}

function snoozeReminder(id, minutes) {
  const reminders = getReminders();
  const r = reminders.find(r => r.id === id);
  if (r) {
    const newTime = new Date(Date.now() + minutes * 60 * 1000);
    r.datetime = newTime.toISOString();
    r.dismissed = false;
    saveReminders(reminders);
  }
}

// --- Modal ---

function openAddReminderModal(container, onUpdate) {
  // Default to 1 hour from now
  const defaultTime = new Date(Date.now() + 60 * 60 * 1000);

  const bodyEl = document.createElement('div');
  bodyEl.innerHTML = `
    <div class="form-field">
      <label class="form-label" for="reminder-title-input">What to remember</label>
      <input type="text" class="input" id="reminder-title-input" placeholder="e.g., Team standup call" />
    </div>
    <div class="form-field">
      <label class="form-label" for="reminder-time-input">When</label>
      <input type="datetime-local" class="input" id="reminder-time-input" value="${toInputDatetime(defaultTime)}" />
    </div>
  `;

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
  addBtn.textContent = 'Set Reminder';

  footerEl.appendChild(cancelBtn);
  footerEl.appendChild(addBtn);

  const modal = openModal({
    title: 'New Reminder',
    body: bodyEl,
    footer: footerEl,
  });

  cancelBtn.addEventListener('click', () => modal.close());
  addBtn.addEventListener('click', () => {
    const title = bodyEl.querySelector('#reminder-title-input').value.trim();
    const datetime = bodyEl.querySelector('#reminder-time-input').value;
    if (!title || !datetime) return;
    
    addReminder({ title, datetime: new Date(datetime).toISOString() });
    modal.close();
    renderReminders(container, onUpdate);
    onUpdate?.();
    showToast('Reminder set');
  });

  bodyEl.querySelector('#reminder-title-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addBtn.click();
  });
}

// --- Countdown Refresh ---

function startCountdownRefresh(container, onUpdate) {
  clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    const countdowns = container.querySelectorAll('.reminder-countdown');
    countdowns.forEach(el => {
      const time = el.dataset.time;
      if (time) {
        el.textContent = relativeTime(time);
        if (isPast(time)) {
          el.classList.add('overdue');
        }
      }
    });
  }, 30000); // Update every 30 seconds
}

export function cleanupReminders() {
  clearInterval(countdownInterval);
}

// --- Notification Handler ---

export function handleReminderDue(reminder) {
  showNotification(`⏰ ${reminder.title}`, {
    body: formatDateTime(reminder.datetime),
    tag: `reminder-${reminder.id}`,
    requireInteraction: true,
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
