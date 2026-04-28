/* ========================================
   AL MANAF — SPA Router
   ======================================== */

const Router = {
  currentPage: null,
  contentEl: null,
  titleEl: null,

  pages: {
    dashboard: { title: 'Dashboard', render: () => PageDashboard.render() },
    produk:    { title: 'Produk', render: () => PageProduk.render() },
    pesanan:   { title: 'Pesanan', render: () => PagePesanan.render() },
    reseller:  { title: 'Reseller', render: () => PageReseller.render() },
    stok:      { title: 'Stok / Inventori', render: () => PageStok.render() },
    laporan:   { title: 'Laporan Keuangan', render: () => PageLaporan.render() },
  },

  init() {
    this.contentEl = document.getElementById('main-content');
    this.titleEl = document.getElementById('topbar-title');
    
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  },

  handleRoute() {
    const hash = window.location.hash.replace('#/', '') || 'dashboard';
    const page = this.pages[hash];
    
    if (!page) {
      this.navigate('dashboard');
      return;
    }

    this.currentPage = hash;
    this.titleEl.textContent = page.title;
    
    // Animate transition
    this.contentEl.style.opacity = '0';
    this.contentEl.style.transform = 'translateY(12px)';
    
    setTimeout(() => {
      this.contentEl.innerHTML = '';
      page.render();
      this.contentEl.style.opacity = '1';
      this.contentEl.style.transform = 'translateY(0)';
      Sidebar.setActive(hash);
      Sidebar.updateBadges();
      
      // Close mobile sidebar
      document.getElementById('sidebar').classList.remove('open');
    }, 150);
  },

  navigate(page) {
    window.location.hash = '#/' + page;
  },
};
