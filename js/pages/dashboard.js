/* ========================================
   AL MANAF — Dashboard Page
   ======================================== */

const PageDashboard = {
  render() {
    const el = document.getElementById('main-content');
    const totalPenjualan = Store.getTotalPenjualan();
    const totalOrder = Store.getTotalOrder();
    const totalProduk = Store.products.length;
    const activeResellers = Store.getActiveResellers();
    const lowStock = Store.getLowStockProducts();
    const recentOrders = Store.orders.slice(0, 5);

    el.innerHTML = `
      <div class="page-header">
        <div class="page-header__left">
          <h1>Dashboard</h1>
          <p>Ringkasan performa bisnis Al Manaf</p>
        </div>
        <div class="page-header__actions">
          <button class="btn btn--outline btn--sm" onclick="Router.navigate('produk')">+ Produk</button>
          <button class="btn btn--primary btn--sm" onclick="Router.navigate('pesanan')">+ Pesanan Baru</button>
        </div>
      </div>

      <!-- Stats -->
      <div class="dashboard-stats">
        <div class="stat-card" style="animation-delay:0ms">
          <div class="stat-card__icon stat-card__icon--accent">💰</div>
          <div class="stat-card__label">Total Penjualan</div>
          <div class="stat-card__value" id="stat-penjualan">${formatRupiah(totalPenjualan)}</div>
          <div class="stat-card__trend stat-card__trend--up">↑ 12% dari bulan lalu</div>
          <div class="stat-card__glow" style="background:var(--color-accent)"></div>
        </div>
        <div class="stat-card" style="animation-delay:60ms">
          <div class="stat-card__icon stat-card__icon--info">🛒</div>
          <div class="stat-card__label">Total Pesanan</div>
          <div class="stat-card__value">${totalOrder}</div>
          <div class="stat-card__trend stat-card__trend--up">↑ 8% dari bulan lalu</div>
          <div class="stat-card__glow" style="background:var(--color-info)"></div>
        </div>
        <div class="stat-card" style="animation-delay:120ms">
          <div class="stat-card__icon stat-card__icon--primary">📦</div>
          <div class="stat-card__label">Total Produk</div>
          <div class="stat-card__value">${totalProduk}</div>
          <div class="stat-card__trend stat-card__trend--up">+2 produk baru</div>
          <div class="stat-card__glow" style="background:var(--color-primary)"></div>
        </div>
        <div class="stat-card" style="animation-delay:180ms">
          <div class="stat-card__icon stat-card__icon--success">👥</div>
          <div class="stat-card__label">Reseller Aktif</div>
          <div class="stat-card__value">${activeResellers}</div>
          <div class="stat-card__trend stat-card__trend--up">↑ 1 baru bergabung</div>
          <div class="stat-card__glow" style="background:var(--color-success)"></div>
        </div>
      </div>

      <!-- Chart + Alerts -->
      <div class="dashboard-grid">
        <div class="chart-card">
          <div class="chart-card__header">
            <h3 class="chart-card__title">Grafik Penjualan</h3>
            <select class="form-select" style="width:auto;padding:6px 32px 6px 10px;font-size:12px" id="chart-period">
              <option value="weekly">Mingguan</option>
              <option value="monthly" selected>Bulanan</option>
            </select>
          </div>
          <canvas id="sales-chart" height="280"></canvas>
        </div>
        <div>
          ${lowStock.length > 0 ? `
            <div class="card" style="margin-bottom:var(--space-lg)">
              <div class="card__header">
                <span class="card__title">⚠️ Stok Rendah</span>
                <button class="btn btn--ghost btn--sm" onclick="Router.navigate('stok')">Lihat Semua</button>
              </div>
              <div class="dashboard-alerts">
                ${lowStock.map(p => `
                  <div class="alert-card ${p.stok <= 0 ? 'alert-card--danger' : 'alert-card--warning'}">
                    <span class="alert-card__icon">${p.stok <= 0 ? '🔴' : '🟡'}</span>
                    <div class="alert-card__content">
                      <div class="alert-card__title">${p.nama}</div>
                      <div style="font-size:12px;color:var(--color-text-muted)">Sisa stok: ${p.stok} / min. ${p.minStok}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <div class="card">
            <div class="card__header">
              <span class="card__title">Aksi Cepat</span>
            </div>
            <div class="quick-actions" style="flex-direction:column">
              <button class="btn btn--outline" onclick="Router.navigate('produk')" style="justify-content:flex-start">📦 Tambah Produk Baru</button>
              <button class="btn btn--outline" onclick="Router.navigate('stok')" style="justify-content:flex-start">📋 Tambah Stok Masuk</button>
              <button class="btn btn--outline" onclick="Router.navigate('reseller')" style="justify-content:flex-start">👥 Daftarkan Reseller</button>
              <button class="btn btn--outline" onclick="Router.navigate('laporan')" style="justify-content:flex-start">💰 Lihat Laporan</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Orders -->
      <div class="table-container">
        <div class="table-container__header">
          <h3 class="table-container__title">Pesanan Terbaru</h3>
          <button class="btn btn--ghost btn--sm" onclick="Router.navigate('pesanan')">Lihat Semua →</button>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr>
              <th>ID</th><th>Tanggal</th><th>Customer</th><th>Reseller</th><th>Total</th><th>Status</th>
            </tr></thead>
            <tbody>
              ${recentOrders.map(o => {
                const reseller = o.resellerId ? Store.getReseller(o.resellerId) : null;
                return `<tr>
                  <td style="font-weight:600;color:var(--color-accent)">${o.id}</td>
                  <td>${formatTanggal(o.tanggal)}</td>
                  <td>${o.customer}</td>
                  <td>${reseller ? reseller.nama : '<span class="text-muted">—</span>'}</td>
                  <td style="font-weight:600">${formatRupiah(o.total)}</td>
                  <td>${getStatusBadge(o.status)}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    this.renderChart();
  },

  renderChart() {
    const ctx = document.getElementById('sales-chart');
    if (!ctx) return;
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr'],
        datasets: [{
          label: 'Penjualan (Rp)',
          data: [4500000, 6200000, 5800000, 8500000],
          backgroundColor: 'rgba(11, 110, 79, 0.6)',
          borderColor: '#0B6E4F',
          borderWidth: 1,
          borderRadius: 6,
        }, {
          label: 'Komisi Reseller',
          data: [900000, 1240000, 1160000, 1700000],
          backgroundColor: 'rgba(212, 168, 67, 0.5)',
          borderColor: '#D4A843',
          borderWidth: 1,
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: '#8B949E', font: { family: 'Inter', size: 12 } } },
        },
        scales: {
          x: { ticks: { color: '#545D68', font: { family: 'Inter' } }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { ticks: { color: '#545D68', font: { family: 'Inter' }, callback: v => 'Rp ' + (v/1000000).toFixed(1) + 'jt' }, grid: { color: 'rgba(255,255,255,0.04)' } },
        }
      }
    });
  }
};
