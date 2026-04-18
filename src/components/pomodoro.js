/**
 * Pomodoro — focus timer with SVG ring, sessions, task linking
 */

import { icons } from '../icons/index.js';
import {
  getSettings,
  savePomodoroSession,
  getTodayStats,
  getStreak,
  getPomodoroTimerState,
  savePomodoroTimerState,
} from '../utils/store.js';
import { formatTimerDisplay } from '../utils/dates.js';
import { playCompletionSound, showNotification } from '../utils/notifications.js';
import { getActiveTasks } from './tasks.js';
import { openModal } from './modal.js';

let worker = null;
let mountedView = {
  container: null,
  onUpdate: null,
};
let hasRestoredState = false;
let pendingCompletion = false;
let state = {
  mode: 'focus', // 'focus' | 'shortBreak' | 'longBreak'
  running: false,
  totalSeconds: 0,
  remaining: 0,
  session: 1,
  linkedTaskId: null,
};

const MODES = {
  focus: { label: 'Focus', color: 'var(--accent)' },
  shortBreak: { label: 'Short Break', color: 'var(--green)' },
  longBreak: { label: 'Long Break', color: 'var(--amber)' },
};

const MIN_TIMER_SECONDS = 60;

function getModeDuration(mode) {
  const settings = getSettings();
  switch (mode) {
    case 'focus': return settings.focusDuration * 60;
    case 'shortBreak': return settings.shortBreak * 60;
    case 'longBreak': return settings.longBreak * 60;
    default: return 25 * 60;
  }
}

function persistTimerState() {
  savePomodoroTimerState({
    ...state,
    updatedAt: Date.now(),
  });
}

function restoreTimerState() {
  if (hasRestoredState) return;
  hasRestoredState = true;

  const saved = getPomodoroTimerState();
  if (!saved || typeof saved !== 'object') return;

  const mode = MODES[saved.mode] ? saved.mode : 'focus';
  const totalSeconds = Number.isFinite(saved.totalSeconds) && saved.totalSeconds > 0
    ? Math.floor(saved.totalSeconds)
    : getModeDuration(mode);
  let remaining = Number.isFinite(saved.remaining)
    ? Math.floor(saved.remaining)
    : totalSeconds;
  remaining = Math.max(0, Math.min(remaining, totalSeconds));

  state.mode = mode;
  state.totalSeconds = totalSeconds;
  state.remaining = remaining;
  state.running = Boolean(saved.running);
  state.session = Number.isFinite(saved.session) && saved.session > 0
    ? Math.floor(saved.session)
    : 1;
  state.linkedTaskId = typeof saved.linkedTaskId === 'string' && saved.linkedTaskId
    ? saved.linkedTaskId
    : null;

  if (state.running) {
    const updatedAt = Number(saved.updatedAt);
    if (Number.isFinite(updatedAt) && updatedAt > 0) {
      const elapsedSeconds = Math.floor((Date.now() - updatedAt) / 1000);
      if (elapsedSeconds > 0) {
        state.remaining = Math.max(0, state.remaining - elapsedSeconds);
      }
    }

    if (state.remaining <= 0) {
      state.running = false;
      pendingCompletion = true;
    }
  }
}

function initWorker() {
  if (worker) return;

  worker = new Worker(
    new URL('../utils/timer-worker.js', import.meta.url),
    { type: 'module' }
  );

  worker.onmessage = (e) => {
    const { type, remaining } = e.data;

    if (type === 'tick') {
      state.remaining = remaining;
      persistTimerState();
      if (mountedView.container) {
        updateTimerDisplay(mountedView.container);
      }
    }

    if (type === 'complete') {
      handleComplete();
    }
  };
}

function handleComplete() {
  state.running = false;
  const settings = getSettings();

  if (state.mode === 'focus') {
    // Save the session
    const minutes = settings.focusDuration;
    savePomodoroSession(minutes);

    // Sound + notification
    if (settings.soundEnabled) playCompletionSound();
    showNotification('Focus session complete!', {
      body: `${minutes} minutes of focused work. Time for a break.`,
    });

    // Advance session counter
    const totalSessions = settings.sessionsBeforeLong || 4;
    if (state.session >= totalSessions) {
      state.mode = 'longBreak';
      state.session = 1;
    } else {
      state.mode = 'shortBreak';
      state.session += 1;
    }
  } else {
    // Break finished
    if (getSettings().soundEnabled) playCompletionSound();
    showNotification('Break is over!', {
      body: 'Ready to focus again?',
    });
    state.mode = 'focus';
  }

  state.totalSeconds = getModeDuration(state.mode);
  state.remaining = state.totalSeconds;

  // Auto-start breaks if setting enabled
  if (settings.autoStartBreaks && state.mode !== 'focus') {
    startTimer();
  }

  persistTimerState();

  if (mountedView.container) {
    renderPomodoro(mountedView.container, mountedView.onUpdate);
  }
}

export function renderPomodoro(container, onUpdate) {
  restoreTimerState();

  mountedView.container = container;
  mountedView.onUpdate = onUpdate;

  if (pendingCompletion) {
    pendingCompletion = false;
    handleComplete();
    return;
  }

  const settings = getSettings();
  const todayStats = getTodayStats();
  const streak = getStreak();
  const totalSessions = settings.sessionsBeforeLong || 4;

  if (!state.totalSeconds) {
    state.totalSeconds = getModeDuration(state.mode);
    state.remaining = state.totalSeconds;
    persistTimerState();
  }

  // Get active tasks for linking
  const activeTasks = getActiveTasks();
  const linkedTask = activeTasks.find(t => t.id === state.linkedTaskId);

  // Calculate ring progress
  const circumference = 2 * Math.PI * 125; // radius = 125
  const progress = state.totalSeconds > 0 ? state.remaining / state.totalSeconds : 1;
  const dashoffset = circumference * (1 - progress);

  // Get current mode color
  const modeColor = MODES[state.mode].color;

  container.innerHTML = `
    <div class="content-inner">
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="heading-xl">Focus</h1>
        </div>
      </div>

      <div class="pomodoro-container">
        <!-- Mode Selector -->
        <div class="pomodoro-modes">
          ${Object.entries(MODES).map(([key, val]) => `
            <button class="pomodoro-mode-btn ${state.mode === key ? 'active' : ''}" data-mode="${key}"
              style="${state.mode === key ? `background: ${val.color}` : ''}">
              ${val.label}
            </button>
          `).join('')}
        </div>

        <!-- Timer Ring -->
        <div class="timer-ring-container">
          <div class="timer-ring-glow ${state.running ? 'active' : ''}" style="background: radial-gradient(circle at center, ${modeColor} 0%, transparent 60%); opacity: ${state.running ? 0.15 : 0};"></div>
          <svg class="timer-svg" viewBox="0 0 260 260">
            <circle class="timer-track" cx="130" cy="130" r="125" />
            <circle class="timer-progress" cx="130" cy="130" r="125"
              style="stroke: ${modeColor}; stroke-dasharray: ${circumference}; stroke-dashoffset: ${dashoffset};"
            />
          </svg>
          <div class="timer-display">
            <div class="timer-time" id="timer-time">${formatTimerDisplay(state.remaining)}</div>
            <div class="timer-label">${MODES[state.mode].label}</div>
            ${state.mode === 'focus' ? `<div class="timer-session">Session ${state.session} of ${totalSessions}</div>` : ''}
          </div>
        </div>

        <!-- Controls -->
        <div class="pomodoro-controls">
          <button class="pomodoro-secondary-btn" id="reset-btn" aria-label="Reset timer" title="Reset">
            ${icons.rotateCcw}
          </button>
          <button class="pomodoro-play-btn" id="play-btn" aria-label="${state.running ? 'Pause' : 'Start'}" title="${state.running ? 'Pause' : 'Start'}"
            style="background: ${modeColor}">
            ${state.running ? icons.pause : icons.play}
          </button>
          <button class="pomodoro-secondary-btn" id="skip-btn" aria-label="Skip to next" title="Skip">
            ${icons.skipForward}
          </button>
        </div>

        <div class="timer-adjuster" role="group" aria-label="Timer adjuster">
          <span class="timer-adjuster-label">Adjust</span>
          <div class="timer-adjuster-actions">
            <button class="timer-adjust-btn" data-adjust="-5" aria-label="Subtract 5 minutes">-5m</button>
            <button class="timer-adjust-btn" data-adjust="-1" aria-label="Subtract 1 minute">-1m</button>
            <button class="timer-adjust-btn" data-adjust="1" aria-label="Add 1 minute">+1m</button>
            <button class="timer-adjust-btn" data-adjust="5" aria-label="Add 5 minutes">+5m</button>
          </div>
        </div>

        <!-- Task Link -->
        <div class="pomodoro-task-link" id="task-link-btn" tabindex="0" role="button">
          ${icons.link}
          <div>
            <div class="pomodoro-task-link-label">${linkedTask ? 'Focusing on' : 'Link a task'}</div>
            ${linkedTask
              ? `<div class="pomodoro-task-link-name">${escapeHtml(linkedTask.title)}</div>`
              : `<div class="pomodoro-task-link-name" style="color: var(--text-muted)">Select a task to focus on</div>`
            }
          </div>
        </div>

        <!-- Stats -->
        <div class="pomodoro-stats">
          <div class="pomodoro-stat">
            <div class="pomodoro-stat-value">${todayStats.focusMinutes}</div>
            <div class="pomodoro-stat-label">Minutes</div>
          </div>
          <div class="pomodoro-stat">
            <div class="pomodoro-stat-value">${todayStats.sessions}</div>
            <div class="pomodoro-stat-label">Sessions</div>
          </div>
          <div class="pomodoro-stat">
            <div class="pomodoro-stat-value">${streak}</div>
            <div class="pomodoro-stat-label">Day Streak</div>
          </div>
        </div>
      </div>
    </div>
  `;

  // --- Initialize worker ---
  initWorker();

  // If timer was running, resume
  if (state.running) {
    worker.postMessage({ type: 'start', seconds: state.remaining });
  }

  // --- Bind Events ---

  // Mode selector
  container.querySelectorAll('.pomodoro-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.running) return; // Don't switch modes while running
      state.mode = btn.dataset.mode;
      state.totalSeconds = getModeDuration(state.mode);
      state.remaining = state.totalSeconds;
      persistTimerState();
      renderPomodoro(container, onUpdate);
    });
  });

  // Play/Pause
  container.querySelector('#play-btn').addEventListener('click', () => {
    if (state.running) {
      pauseTimer();
    } else {
      startTimer();
    }
    renderPomodoro(container, onUpdate);
  });

  // Reset
  container.querySelector('#reset-btn').addEventListener('click', () => {
    resetTimer();
    renderPomodoro(container, onUpdate);
  });

  // Skip
  container.querySelector('#skip-btn').addEventListener('click', () => {
    skipTimer();
  });

  // Task link
  container.querySelector('#task-link-btn').addEventListener('click', () => {
    openTaskLinkModal(container, onUpdate);
  });

  // Timer adjuster
  container.querySelectorAll('.timer-adjust-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const minutes = Number(btn.dataset.adjust);
      if (!Number.isFinite(minutes) || minutes === 0) return;
      adjustTimerByMinutes(minutes);
      renderPomodoro(container, onUpdate);
    });
  });
}

function startTimer() {
  if (!worker) initWorker();
  state.running = true;
  worker.postMessage({ type: 'start', seconds: state.remaining });
  persistTimerState();
}

function pauseTimer() {
  state.running = false;
  worker?.postMessage({ type: 'pause' });
  persistTimerState();
}

function resetTimer() {
  state.running = false;
  worker?.postMessage({ type: 'reset', seconds: 0 });
  state.totalSeconds = getModeDuration(state.mode);
  state.remaining = state.totalSeconds;
  persistTimerState();
}

function skipTimer() {
  state.running = false;
  worker?.postMessage({ type: 'reset', seconds: 0 });
  handleComplete();
}

function adjustTimerByMinutes(minutes) {
  if (!state.totalSeconds) {
    state.totalSeconds = getModeDuration(state.mode);
  }

  const deltaSeconds = minutes * 60;
  const nextRemaining = Math.max(MIN_TIMER_SECONDS, state.remaining + deltaSeconds);
  const appliedDelta = nextRemaining - state.remaining;

  state.remaining = nextRemaining;
  state.totalSeconds = Math.max(MIN_TIMER_SECONDS, state.totalSeconds + appliedDelta);

  if (state.running && worker) {
    worker.postMessage({ type: 'start', seconds: state.remaining });
  }

  persistTimerState();
}

function updateTimerDisplay(container) {
  const timeEl = container.querySelector('#timer-time');
  if (timeEl) {
    timeEl.textContent = formatTimerDisplay(state.remaining);
  }

  // Update progress ring
  const progressEl = container.querySelector('.timer-progress');
  if (progressEl) {
    const circumference = 2 * Math.PI * 125;
    const progress = state.totalSeconds > 0 ? state.remaining / state.totalSeconds : 1;
    const dashoffset = circumference * (1 - progress);
    progressEl.style.strokeDashoffset = dashoffset;
  }

  // Update page title with timer
  if (state.running) {
    document.title = `${formatTimerDisplay(state.remaining)} — Rem`;
  }
}

function openTaskLinkModal(container, onUpdate) {
  const activeTasks = getActiveTasks();

  const bodyEl = document.createElement('div');
  if (activeTasks.length === 0) {
    bodyEl.innerHTML = `
      <div class="empty-state" style="padding: 24px 0;">
        <div class="empty-state-icon">${icons.inbox}</div>
        <div class="empty-state-title">No active tasks</div>
        <div class="empty-state-desc">Add a task first, then link it here.</div>
      </div>
    `;
  } else {
    bodyEl.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 4px;">
        <button class="task-item ${!state.linkedTaskId ? 'active' : ''}" data-task-id="" style="cursor: pointer; border: 1px solid ${!state.linkedTaskId ? 'var(--accent)' : 'transparent'}; margin-bottom: 4px;">
          <div class="task-body">
            <span class="task-title" style="color: var(--text-muted)">No task (free focus)</span>
          </div>
        </button>
        ${activeTasks.map(t => `
          <button class="task-item ${state.linkedTaskId === t.id ? 'active' : ''}" data-task-id="${t.id}" style="cursor: pointer; border: 1px solid ${state.linkedTaskId === t.id ? 'var(--accent)' : 'transparent'};">
            <span class="task-priority p${t.priority || 4}"></span>
            <div class="task-body">
              <span class="task-title">${escapeHtml(t.title)}</span>
            </div>
          </button>
        `).join('')}
      </div>
    `;
  }

  const { close } = openModal({
    title: 'Focus on a task',
    body: bodyEl,
  });

  bodyEl.querySelectorAll('.task-item[data-task-id]').forEach(item => {
    item.addEventListener('click', () => {
      state.linkedTaskId = item.dataset.taskId || null;
      persistTimerState();
      close();
      renderPomodoro(container, onUpdate);
    });
  });
}

export function cleanupPomodoro() {
  mountedView.container = null;
  mountedView.onUpdate = null;
}

// Public: check if timer is running (for keyboard shortcuts)
export function isTimerRunning() {
  return state.running;
}

export function toggleTimer(container, onUpdate) {
  mountedView.container = container;
  mountedView.onUpdate = onUpdate;

  if (state.running) {
    pauseTimer();
  } else {
    if (!worker) initWorker();
    startTimer();
  }
  renderPomodoro(container, onUpdate);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
