/**
 * Browser Notifications — permission + scheduling
 */

let permissionGranted = false;

export async function requestPermission() {
  if (!('Notification' in window)) return false;
  
  if (Notification.permission === 'granted') {
    permissionGranted = true;
    return true;
  }
  
  if (Notification.permission === 'denied') return false;
  
  const result = await Notification.requestPermission();
  permissionGranted = result === 'granted';
  return permissionGranted;
}

export function hasPermission() {
  return 'Notification' in window && Notification.permission === 'granted';
}

export function showNotification(title, options = {}) {
  if (!hasPermission()) return null;
  
  try {
    const notification = new Notification(title, {
      icon: '/favicon.svg',
      badge: '/favicon.svg',
      silent: false,
      ...options,
    });
    
    // Auto-close after 10 seconds
    setTimeout(() => notification.close(), 10000);
    
    return notification;
  } catch {
    return null;
  }
}

/**
 * Start a background interval that checks reminders every 5 seconds.
 * It tracks the last successful check timestamp so reminders are not
 * missed after tab throttling, sleep, or app restarts.
 */
let reminderCheckInterval = null;
const LAST_CHECK_KEY = 'rem_last_reminder_check_at';

export function startReminderChecker(getReminders, onReminderDue) {
  stopReminderChecker();

  let lastCheckedAt = Date.now() - 60000;
  try {
    const saved = Number(localStorage.getItem(LAST_CHECK_KEY));
    if (Number.isFinite(saved) && saved > 0) {
      lastCheckedAt = saved;
    }
  } catch {
    // localStorage may be unavailable in private/sandboxed contexts
  }
  
  reminderCheckInterval = setInterval(() => {
    const reminders = getReminders();
    const now = Date.now();
    
    reminders.forEach((reminder) => {
      if (reminder.dismissed) return;
      
      const reminderTime = new Date(reminder.datetime).getTime();
      // Fire reminders that became due since the last completed check.
      if (reminderTime <= now && reminderTime > lastCheckedAt) {
        onReminderDue(reminder);
      }
    });

    lastCheckedAt = now;
    try {
      localStorage.setItem(LAST_CHECK_KEY, String(lastCheckedAt));
    } catch {
      // Ignore storage write failures.
    }
  }, 5000); // Check every 5 seconds for accuracy
}

export function stopReminderChecker() {
  if (reminderCheckInterval) {
    clearInterval(reminderCheckInterval);
    reminderCheckInterval = null;
  }
}

/**
 * Play a completion sound using Web Audio API
 */
export function playCompletionSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Play two quick sine tones: a pleasant "ding-ding"
    const playTone = (freq, startTime, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.3, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    
    const now = ctx.currentTime;
    playTone(880, now, 0.3);        // A5
    playTone(1108.73, now + 0.15, 0.4); // C#6
    
    // Clean up context after sounds finish
    setTimeout(() => ctx.close(), 1000);
  } catch {
    // Web Audio not available — silent fallback
  }
}
