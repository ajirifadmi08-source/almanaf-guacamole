/* ========================================
   AL MANAF — Modal System
   ======================================== */

const Modal = {
  backdrop: null,
  container: null,
  
  init() {
    this.backdrop = document.getElementById('modal-backdrop');
    this.container = document.getElementById('modal-container');
    this.backdrop.addEventListener('click', () => this.close());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });
  },

  open(title, bodyHtml, footerHtml = '', size = '') {
    this.container.className = `modal ${size ? 'modal--' + size : ''}`;
    this.container.innerHTML = `
      <div class="modal__header">
        <h3 class="modal__title">${title}</h3>
        <button class="modal__close" onclick="Modal.close()">✕</button>
      </div>
      <div class="modal__body">${bodyHtml}</div>
      ${footerHtml ? `<div class="modal__footer">${footerHtml}</div>` : ''}
    `;
    this.backdrop.classList.add('active');
    this.container.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  close() {
    this.backdrop.classList.remove('active');
    this.container.classList.remove('active');
    document.body.style.overflow = '';
  },
};
