/**
 * Date utilities — formatting and relative time
 */

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * Format a date into a relative human string
 * e.g. "in 2h 30m", "3d ago", "just now"
 */
export function relativeTime(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const absDiff = Math.abs(diff);

  if (absDiff < MINUTE) return 'just now';

  const isFuture = diff > 0;
  const prefix = isFuture ? 'in ' : '';
  const suffix = isFuture ? '' : ' ago';

  if (absDiff < HOUR) {
    const mins = Math.floor(absDiff / MINUTE);
    return `${prefix}${mins}m${suffix}`;
  }

  if (absDiff < DAY) {
    const hours = Math.floor(absDiff / HOUR);
    const mins = Math.floor((absDiff % HOUR) / MINUTE);
    return mins > 0
      ? `${prefix}${hours}h ${mins}m${suffix}`
      : `${prefix}${hours}h${suffix}`;
  }

  const days = Math.floor(absDiff / DAY);
  if (days < 30) {
    return `${prefix}${days}d${suffix}`;
  }

  return formatDate(dateStr);
}

/**
 * Format date as "Apr 16" or "Apr 16, 2025"
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const sameYear = date.getFullYear() === now.getFullYear();
  
  const opts = { month: 'short', day: 'numeric' };
  if (!sameYear) opts.year = 'numeric';
  
  return date.toLocaleDateString('en-US', opts);
}

/**
 * Format time as "2:30 PM"
 */
export function formatTime(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Format date + time for display on reminder cards
 */
export function formatDateTime(dateStr) {
  return `${formatDate(dateStr)} · ${formatTime(dateStr)}`;
}

/**
 * Check if a date is in the past
 */
export function isPast(dateStr) {
  return new Date(dateStr).getTime() < Date.now();
}

/**
 * Check if a date is today
 */
export function isToday(dateStr) {
  const d = new Date(dateStr);
  const n = new Date();
  return d.getDate() === n.getDate()
    && d.getMonth() === n.getMonth()
    && d.getFullYear() === n.getFullYear();
}

/**
 * Get a datetime-local input value from a Date
 */
export function toInputDatetime(date) {
  const d = date || new Date();
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 16);
}

/**
 * Format seconds into MM:SS
 */
export function formatTimerDisplay(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
