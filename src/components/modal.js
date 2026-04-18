/**
 * Modal — reusable modal component
 */

import { icons } from '../icons/index.js';

const modalRoot = document.getElementById('modal-root');

export function openModal({ title, body, footer, onClose }) {
  closeModal();

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'active-modal';

  overlay.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">${title}</h2>
        <button class="btn-icon modal-close-btn" aria-label="Close modal">${icons.x}</button>
      </div>
      <div class="modal-body" id="modal-body-content"></div>
      ${footer ? '<div class="modal-footer" id="modal-footer-content"></div>' : ''}
    </div>
  `;

  modalRoot.appendChild(overlay);

  // Inject body content
  const bodyContainer = overlay.querySelector('#modal-body-content');
  if (typeof body === 'string') {
    bodyContainer.innerHTML = body;
  } else if (body instanceof HTMLElement) {
    bodyContainer.appendChild(body);
  }

  // Inject footer content
  if (footer) {
    const footerContainer = overlay.querySelector('#modal-footer-content');
    if (typeof footer === 'string') {
      footerContainer.innerHTML = footer;
    } else if (footer instanceof HTMLElement) {
      footerContainer.appendChild(footer);
    }
  }

  // Close handlers
  const close = () => {
    closeModal();
    onClose?.();
  };

  overlay.querySelector('.modal-close-btn').addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  // Focus trap — focus first input
  requestAnimationFrame(() => {
    const firstInput = overlay.querySelector('input, textarea, select, button:not(.modal-close-btn)');
    firstInput?.focus();
  });

  return { close, overlay };
}

export function closeModal() {
  const existing = document.getElementById('active-modal');
  if (existing) existing.remove();
}

/**
 * Show a confirmation dialog
 */
export function confirmModal({ title, message, confirmText = 'Confirm', danger = false }) {
  return new Promise((resolve) => {
    const bodyEl = document.createElement('div');
    bodyEl.innerHTML = `<p style="font-size: 14px; color: var(--text-secondary); line-height: 1.6;">${message}</p>`;

    const footerEl = document.createElement('div');
    footerEl.style.display = 'flex';
    footerEl.style.gap = '12px';
    footerEl.style.justifyContent = 'flex-end';
    footerEl.style.width = '100%';

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'btn btn-secondary';
    cancelBtn.textContent = 'Cancel';

    const confirmBtn = document.createElement('button');
    confirmBtn.className = `btn ${danger ? 'btn-primary' : 'btn-primary'}`;
    if (danger) {
      confirmBtn.style.background = 'var(--red)';
    }
    confirmBtn.textContent = confirmText;

    footerEl.appendChild(cancelBtn);
    footerEl.appendChild(confirmBtn);

    const modal = openModal({
      title,
      body: bodyEl,
      footer: footerEl,
      onClose: () => resolve(false),
    });

    cancelBtn.addEventListener('click', () => {
      modal.close();
      resolve(false);
    });

    confirmBtn.addEventListener('click', () => {
      modal.close();
      resolve(true);
    });
  });
}
