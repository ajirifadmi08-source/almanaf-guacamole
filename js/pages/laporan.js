/* ========================================
   AL MANAF — Laporan Keuangan Page
   ======================================== */

const PageLaporan = {
  activeTab: 'pnl',

  render() {
    const el = document.getElementById('main-content');
    el.innerHTML = `
      <div class="page-header">
        <div class="page-header__left">
          <h1>Laporan Keuangan</h1>
          <p>Analisis pendapatan, biaya, dan performa penjualan</p>
        </div>
        <div class="page-header__actions">
          <button class="btn btn--outline" onclick="PageLaporan.exportCSV()">📥 Export CSV</button>
        </div>
      </div>

      <div class="tabs">
        <button class="tab ${this.activeTab === 'pnl' ? 'active' : ''}" onclick="PageLaporan.setTab('pnl')">Laba Rugi (P&L)</button>
        <button class="tab ${this.activeTab === 'sales' ? 'active' : ''}" onclick="PageLaporan.setTab('sales')">Sales Report</button>
      </div>
      <div id="laporan-tab-content"></div>
    `;

    if (this.activeTab === 'pnl') this.renderPnL();
    else this.renderSales();
  },

  setTab(t) { this.activeTab = t; this.render(); },

  renderPnL() {
    const container = document.getElementById('laporan-tab-content');
    const completedOrders = Store.orders.filter(o => o.status === 'selesai');
    const totalRevenue = completedOrders.reduce((s, o) => s + o.total, 0);

    // Calculate COGS
    let totalCOGS = 0;
    completedOrders.forEach(o => {
      o.items.forEach(i => {
        const p = Store.getProduct(i.produkId);
        if (p) totalCOGS += p.hargaModal * i.qty;
      });
    });

    // Calculate commissions
    let totalKomisi = 0;
    completedOrders.forEach(o => {
      if (o.resellerId) totalKomisi += o.total * Store.settings.commissionRate;
    });

    const profit = totalRevenue - totalCOGS - totalKomisi;

    container.innerHTML = `
      <div class="pnl-summary">
        <div class="card pnl-card">
          <div class="pnl-card__value pnl-card__value--revenue">${formatRupiah(totalRevenue)}</div>
          <div class="pnl-card__label">Total Pendapatan</div>
        </div>
        <div class="card pnl-card">
          <div class="pnl-card__value pnl-card__value--cogs">${formatRupiah(totalCOGS)}</div>
          <div class="pnl-card__label">Harga Modal (COGS)</div>
        </div>
        <div class="card pnl-card">
          <div class="pnl-card__value pnl-card__value--commission">${formatRupiah(totalKomisi)}</div>
          <div class="pnl-card__label">Komisi Reseller</div>
        </div>
        <div class="card pnl-card">
          <div class="pnl-card__value ${profit >= 0 ? 'pnl-card__value--profit' : 'pnl-card__value--loss'}">${formatRupiah(profit)}</div>
          <div class="pnl-card__label">Laba Bersih</div>
        </div>
      </div>

      <div class="dashboard-grid" style="margin-bottom:24px">
        <div class="chart-card">
          <div class="chart-card__header">
            <h3 class="chart-card__title">Distribusi Pendapatan</h3>
          </div>
          <canvas id="pnl-chart" height="260"></canvas>
        </div>
        <div class="card">
          <div class="card__header"><span class="card__title">Ringkasan</span></div>
          <div style="display:flex;flex-direction:column;gap:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--color-surface-border)">
              <span style="font-size:13px;color:var(--color-text-muted)">Pesanan Selesai</span>
              <span style="font-weight:700">${completedOrders.length}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--color-surface-border)">
              <span style="font-size:13px;color:var(--color-text-muted)">Rata-rata per Order</span>
              <span style="font-weight:700">${completedOrders.length > 0 ? formatRupiah(Math.round(totalRevenue / completedOrders.length)) : 'Rp 0'}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--color-surface-border)">
              <span style="font-size:13px;color:var(--color-text-muted)">Margin Keuntungan</span>
              <span style="font-weight:700;color:${profit >= 0 ? 'var(--color-success)' : 'var(--color-danger)'}">${totalRevenue > 0 ? (profit / totalRevenue * 100).toFixed(1) : 0}%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0">
              <span style="font-size:13px;color:var(--color-text-muted)">Via Reseller</span>
              <span style="font-weight:700">${completedOrders.filter(o => o.resellerId).length} pesanan</span>
            </div>
          </div>
        </div>
      </div>

      <div class="table-container">
        <div class="table-container__header">
          <h3 class="table-container__title">Detail Transaksi Keuangan</h3>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>Tanggal</th><th>Order</th><th>Tipe</th><th>Jumlah</th><th>Keterangan</th></tr></thead>
            <tbody>
              ${Store.finances.map(f => `<tr>
                <td>${formatTanggal(f.tanggal)}</td>
                <td style="color:var(--color-accent);font-weight:600">${f.orderId}</td>
                <td><span class="badge ${f.tipe === 'kredit' ? 'badge--success' : 'badge--danger'}">${f.tipe === 'kredit' ? 'Kredit' : 'Debit'}</span></td>
                <td style="font-weight:600;color:${f.tipe === 'kredit' ? 'var(--color-success)' : 'var(--color-danger)'}">${f.tipe === 'kredit' ? '+' : '−'} ${formatRupiah(f.jumlah)}</td>
                <td style="color:var(--color-text-muted)">${f.keterangan}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Render pie chart
    setTimeout(() => {
      const ctx = document.getElementById('pnl-chart');
      if (!ctx) return;
      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Laba Bersih', 'Harga Modal (COGS)', 'Komisi Reseller'],
          datasets: [{
            data: [Math.max(profit, 0), totalCOGS, totalKomisi],
            backgroundColor: ['#3FB950', '#D29922', '#D4A843'],
            borderColor: '#161B22',
            borderWidth: 3,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: '#8B949E', font: { family: 'Inter', size: 12 }, padding: 16 } },
          },
          cutout: '60%',
        }
      });
    }, 100);
  },

  renderSales() {
    const container = document.getElementById('laporan-tab-content');
    // Per-reseller breakdown
    const resellerStats = Store.resellers.map(r => {
      const orders = Store.orders.filter(o => o.resellerId === r.id && o.status === 'selesai');
      return { ...r, orderCount: orders.length, revenue: orders.reduce((s, o) => s + o.total, 0) };
    }).sort((a, b) => b.revenue - a.revenue);

    const directOrders = Store.orders.filter(o => !o.resellerId && o.status === 'selesai');
    const directRevenue = directOrders.reduce((s, o) => s + o.total, 0);

    container.innerHTML = `
      <div class="chart-card" style="margin-bottom:24px">
        <div class="chart-card__header">
          <h3 class="chart-card__title">Performa Penjualan per Channel</h3>
        </div>
        <canvas id="sales-report-chart" height="280"></canvas>
      </div>

      <div class="table-container">
        <div class="table-container__header">
          <h3 class="table-container__title">Breakdown per Channel</h3>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>Channel</th><th>Pesanan</th><th>Revenue</th><th>Kontribusi</th></tr></thead>
            <tbody>
              <tr style="background:var(--color-surface-hover)">
                <td style="font-weight:600">🏪 Penjualan Langsung</td>
                <td>${directOrders.length}</td>
                <td style="font-weight:700">${formatRupiah(directRevenue)}</td>
                <td><span class="badge badge--info">${Store.getTotalPenjualan() > 0 ? (directRevenue / Store.getTotalPenjualan() * 100).toFixed(1) : 0}%</span></td>
              </tr>
              ${resellerStats.map(r => `<tr>
                <td><div style="font-weight:600">👤 ${r.nama}</div><div style="font-size:11px;color:var(--color-text-faint)">${getTierBadge(r.tier)}</div></td>
                <td>${r.orderCount}</td>
                <td style="font-weight:700">${formatRupiah(r.revenue)}</td>
                <td><span class="badge badge--accent">${Store.getTotalPenjualan() > 0 ? (r.revenue / Store.getTotalPenjualan() * 100).toFixed(1) : 0}%</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Render bar chart
    setTimeout(() => {
      const ctx = document.getElementById('sales-report-chart');
      if (!ctx) return;
      const labels = ['Langsung', ...resellerStats.map(r => r.nama)];
      const data = [directRevenue, ...resellerStats.map(r => r.revenue)];
      const colors = ['#58A6FF', '#0B6E4F', '#D4A843', '#3FB950', '#F85149'];
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels,
          datasets: [{ label: 'Revenue (Rp)', data, backgroundColor: labels.map((_, i) => colors[i % colors.length] + '99'), borderColor: labels.map((_, i) => colors[i % colors.length]), borderWidth: 1, borderRadius: 6 }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: 'y',
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: '#545D68', font: { family: 'Inter' }, callback: v => formatRupiah(v) }, grid: { color: 'rgba(255,255,255,0.04)' } },
            y: { ticks: { color: '#8B949E', font: { family: 'Inter', size: 12 } }, grid: { display: false } },
          }
        }
      });
    }, 100);
  },

  exportCSV() {
    const completedOrders = Store.orders.filter(o => o.status === 'selesai');
    let csv = 'ID Order,Tanggal,Customer,Reseller,Total,Komisi\n';
    completedOrders.forEach(o => {
      const r = o.resellerId ? Store.getReseller(o.resellerId) : null;
      const komisi = r ? o.total * Store.settings.commissionRate : 0;
      csv += `${o.id},${o.tanggal},${o.customer},${r ? r.nama : '-'},${o.total},${komisi}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-almanaf-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    Toast.success('Export Berhasil', 'File CSV telah diunduh');
  },
};
