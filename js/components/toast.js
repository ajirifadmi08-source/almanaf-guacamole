/* ========================================
   AL MANAF — Toast Notifications
   ======================================== */

const Toast = {
  container: null,

  init() {
    this.container = document.getElementById('toast-container');
  },

  show(type, title, message, duration = 3500) {
    const icons = { success: '✅', warning: '⚠️', danger: '❌', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <span class="toast__icon">${icons[type] || 'ℹ️'}</span>
      <div class="toast__content">
        <div class="toast__title">${title}</div>
        ${message ? `<div class="toast__message">${message}</div>` : ''}
      </div>
      <button class="toast__close" onclick="Toast.remove(this.parentElement)">✕</button>
    `;
    this.container.appendChild(toast);
    setTimeout(() => this.remove(toast), duration);
  },

  remove(el) {
    if (!el || !el.parentElement) return;
    el.classList.add('removing');
    setTimeout(() => el.remove(), 200);
  },

  success(title, msg) { this.show('success', title, msg); },
  warning(title, msg) { this.show('warning', title, msg); },
  error(title, msg) { this.show('danger', title, msg); },
  info(title, msg) { this.show('info', title, msg); },
};
