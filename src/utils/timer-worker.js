/**
 * Timer Web Worker — accurate second-by-second ticks
 * This runs in a separate thread so it won't drift when the tab is unfocused.
 */

let interval = null;
let remaining = 0;
let running = false;

self.onmessage = function (e) {
  const { type, seconds } = e.data;

  switch (type) {
    case 'start':
      remaining = seconds;
      running = true;
      clearInterval(interval);
      interval = setInterval(() => {
        if (!running) return;
        remaining -= 1;
        self.postMessage({ type: 'tick', remaining });
        if (remaining <= 0) {
          running = false;
          clearInterval(interval);
          self.postMessage({ type: 'complete' });
        }
      }, 1000);
      break;

    case 'pause':
      running = false;
      clearInterval(interval);
      break;

    case 'resume':
      if (remaining <= 0) break;
      running = true;
      clearInterval(interval);
      interval = setInterval(() => {
        if (!running) return;
        remaining -= 1;
        self.postMessage({ type: 'tick', remaining });
        if (remaining <= 0) {
          running = false;
          clearInterval(interval);
          self.postMessage({ type: 'complete' });
        }
      }, 1000);
      break;

    case 'reset':
      running = false;
      clearInterval(interval);
      remaining = seconds || 0;
      self.postMessage({ type: 'tick', remaining });
      break;

    case 'status':
      self.postMessage({ type: 'status', remaining, running });
      break;
  }
};
