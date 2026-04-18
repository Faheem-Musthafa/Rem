/**
 * Store — localStorage abstraction with JSON serialization
 */

const STORE_PREFIX = 'rem_';

function getKey(key) {
  return STORE_PREFIX + key;
}

export function get(key, fallback = null) {
  try {
    const raw = localStorage.getItem(getKey(key));
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function set(key, value) {
  try {
    localStorage.setItem(getKey(key), JSON.stringify(value));
  } catch (e) {
    console.error('Store: Failed to save', key, e);
  }
}

export function remove(key) {
  localStorage.removeItem(getKey(key));
}

// --- Tasks ---
export function getTasks() {
  return get('tasks', []);
}

export function saveTasks(tasks) {
  set('tasks', tasks);
}

// --- Reminders ---
export function getReminders() {
  return get('reminders', []);
}

export function saveReminders(reminders) {
  set('reminders', reminders);
}

// --- Pomodoro ---
export function getPomodoroStats() {
  const today = new Date().toISOString().split('T')[0];
  const stats = get('pomodoro_stats', {});
  if (!stats[today]) {
    stats[today] = { sessions: 0, focusMinutes: 0 };
  }
  return stats;
}

export function savePomodoroSession(minutes) {
  const today = new Date().toISOString().split('T')[0];
  const stats = getPomodoroStats();
  if (!stats[today]) {
    stats[today] = { sessions: 0, focusMinutes: 0 };
  }
  stats[today].sessions += 1;
  stats[today].focusMinutes += minutes;
  set('pomodoro_stats', stats);
  return stats[today];
}

export function getTodayStats() {
  const today = new Date().toISOString().split('T')[0];
  const stats = getPomodoroStats();
  return stats[today] || { sessions: 0, focusMinutes: 0 };
}

export function getStreak() {
  const stats = getPomodoroStats();
  const dates = Object.keys(stats).sort().reverse();
  let streak = 0;
  const now = new Date();
  
  for (let i = 0; i < dates.length; i++) {
    const expected = new Date(now);
    expected.setDate(expected.getDate() - i);
    const expectedStr = expected.toISOString().split('T')[0];
    
    if (dates[i] === expectedStr && stats[dates[i]].sessions > 0) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function getPomodoroTimerState() {
  return get('pomodoro_timer_state', null);
}

export function savePomodoroTimerState(timerState) {
  set('pomodoro_timer_state', timerState);
}

export function clearPomodoroTimerState() {
  remove('pomodoro_timer_state');
}

// --- Settings ---
export function getSettings() {
  return get('settings', {
    focusDuration: 25,
    shortBreak: 5,
    longBreak: 15,
    autoStartBreaks: false,
    sessionsBeforeLong: 4,
    soundEnabled: true,
  });
}

export function saveSettings(settings) {
  set('settings', settings);
}

// --- Export/Import ---
export function exportData() {
  const data = {
    tasks: getTasks(),
    reminders: getReminders(),
    pomodoroStats: get('pomodoro_stats', {}),
    pomodoroTimerState: getPomodoroTimerState(),
    settings: getSettings(),
    exportedAt: new Date().toISOString(),
    version: 1,
  };
  return JSON.stringify(data, null, 2);
}

export function importData(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    if (data.tasks) saveTasks(data.tasks);
    if (data.reminders) saveReminders(data.reminders);
    if (data.pomodoroStats) set('pomodoro_stats', data.pomodoroStats);
    if (data.pomodoroTimerState) savePomodoroTimerState(data.pomodoroTimerState);
    if (data.settings) saveSettings(data.settings);
    return true;
  } catch {
    return false;
  }
}
