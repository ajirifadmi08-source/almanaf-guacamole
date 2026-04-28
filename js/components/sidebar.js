/* ========================================
   AL MANAF — Sidebar Component
   ======================================== */

const Sidebar = {
  init() {
    this.render();
    this.bindEvents();
  },

  render() {
    const sidebar = document.getElementById('sidebar');
    sidebar.innerHTML = `
      <div class="sidebar__brand">
        <img src="assets/logo.png" alt="Al Manaf" class="sidebar__logo">
        <div class="sidebar__brand-info">
          <span class="sidebar__brand-name">AL MANAF</span>
          <span class="sidebar__brand-tagline">Premium Muslim Outfit</span>
        </div>
      </div>

      <nav class="sidebar__nav">
        <div class="sidebar__section-label">Menu Utama</div>
        <button class="sidebar__link active" data-page="dashboard" id="nav-dashboard">
          <svg class="sidebar__link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          <span class="sidebar__link-text">Dashboard</span>
        </button>
        <button class="sidebar__link" data-page="produk" id="nav-produk">
          <svg class="sidebar__link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
          <span class="sidebar__link-text">Produk</span>
        </button>
        <button class="sidebar__link" data-page="pesanan" id="nav-pesanan">
          <svg class="sidebar__link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span class="sidebar__link-text">Pesanan</span>
          <span class="sidebar__link-badge" id="pending-badge" style="display:none">0</span>
        </button>

        <div class="sidebar__section-label">Manajemen</div>
        <button class="sidebar__link" data-page="reseller" id="nav-reseller">
          <svg class="sidebar__link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span class="sidebar__link-text">Reseller</span>
        </button>
        <button class="sidebar__link" data-page="stok" id="nav-stok">
          <svg class="sidebar__link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/></svg>
          <span class="sidebar__link-text">Stok / Inventori</span>
          <span class="sidebar__link-badge" id="lowstock-badge" style="display:none">0</span>
        </button>
        <button class="sidebar__link" data-page="laporan" id="nav-laporan">
          <svg class="sidebar__link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>
          <span class="sidebar__link-text">Laporan Keuangan</span>
        </button>
      </nav>

      <div class="sidebar__footer">
        <button class="sidebar__mode-toggle" onclick="Sidebar.toggleReseller()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
          <span class="sidebar__mode-label">Mode Reseller</span>
          <span class="sidebar__mode-status ${Store.resellerMode ? 'on' : 'off'}" id="reseller-status">${Store.resellerMode ? 'ON' : 'OFF'}</span>
        </button>
      </div>
    `;
  },

  bindEvents() {
    document.querySelectorAll('.sidebar__link[data-page]').forEach(link => {
      link.addEventListener('click', () => {
        Router.navigate(link.dataset.page);
      });
    });

    // Hamburger
    const hamburger = document.getElementById('sidebar-hamburger');
    const overlay = document.getElementById('sidebar-overlay');
    const sidebar = document.getElementById('sidebar');
    
    if (hamburger) {
      hamburger.addEventListener('click', () => sidebar.classList.toggle('open'));
    }
    if (overlay) {
      overlay.addEventListener('click', () => sidebar.classList.remove('open'));
    }
  },

  setActive(page) {
    document.querySelectorAll('.sidebar__link').forEach(l => l.classList.remove('active'));
    const el = document.querySelector(`.sidebar__link[data-page="${page}"]`);
    if (el) el.classList.add('active');
  },

  toggleReseller() {
    Store.resellerMode = !Store.resellerMode;
    const el = document.getElementById('reseller-status');
    el.textContent = Store.resellerMode ? 'ON' : 'OFF';
    el.className = 'sidebar__mode-status ' + (Store.resellerMode ? 'on' : 'off');
    Store.save();
    Toast.info('Mode Reseller', Store.resellerMode ? 'Mode reseller diaktifkan — harga reseller ditampilkan' : 'Mode reseller dinonaktifkan');
    Store.emit('resellerModeChanged');
  },

  updateBadges() {
    const pending = Store.orders.filter(o => o.status === 'pending').length;
    const pendingBadge = document.getElementById('pending-badge');
    if (pendingBadge) {
      pendingBadge.style.display = pending > 0 ? 'inline' : 'none';
      pendingBadge.textContent = pending;
    }
    const lowStock = Store.getLowStockProducts().length;
    const lsBadge = document.getElementById('lowstock-badge');
    if (lsBadge) {
      lsBadge.style.display = lowStock > 0 ? 'inline' : 'none';
      lsBadge.textContent = lowStock;
    }
  },
};
