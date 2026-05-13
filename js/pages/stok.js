/* ========================================
   AL MANAF — Stok / Inventori Page
   ======================================== */

const PageStok = {
  activeTab: 'ringkasan',

  render() {
    const el = document.getElementById('main-content');
    el.innerHTML = `
      <div class="page-header">
        <div class="page-header__left">
          <h1>Stok / Inventori</h1>
          <p>Pantau dan kelola stok barang</p>
        </div>
        <div class="page-header__actions">
          <button class="btn btn--primary" onclick="PageStok.openTambahStok()">+ Tambah Stok Masuk</button>
        </div>
      </div>

      <div class="tabs">
        <button class="tab ${this.activeTab === 'ringkasan' ? 'active' : ''}" onclick="PageStok.setTab('ringkasan')">Ringkasan Stok</button>
        <button class="tab ${this.activeTab === 'mutasi' ? 'active' : ''}" onclick="PageStok.setTab('mutasi')">Mutasi Stok</button>
      </div>
      <div id="stok-tab-content"></div>
    `;

    if (this.activeTab === 'ringkasan') this.renderRingkasan();
    else this.renderMutasi();
  },

  setTab(t) { this.activeTab = t; this.render(); },

  renderRingkasan() {
    const container = document.getElementById('stok-tab-content');
    const lowStock = Store.getLowStockProducts();

    container.innerHTML = `
      ${lowStock.length > 0 ? `
        <div class="alert-card alert-card--warning" style="margin-bottom:20px">
          <span class="alert-card__icon">⚠️</span>
          <div class="alert-card__content">
            <div class="alert-card__title">${lowStock.length} produk memerlukan perhatian stok</div>
            <div style="font-size:12px;color:var(--color-text-muted)">${lowStock.map(p => p.nama).join(', ')}</div>
          </div>
        </div>
      ` : ''}

      <div class="table-container">
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr>
              <th>Produk</th><th>Kategori</th><th>Stok Saat Ini</th><th>Min. Stok</th><th>Status</th><th>Aksi</th>
            </tr></thead>
            <tbody>
              ${Store.products.map(p => `<tr>
                <td style="font-weight:600">${p.nama}</td>
                <td><span class="badge badge--neutral">${p.kategori}</span></td>
                <td>
                  <div class="stock-adjust">
                    <button class="stock-adjust__btn" onclick="PageStok.adjustStok(${p.id}, -1)">−</button>
                    <span class="stock-adjust__value">${p.stok}</span>
                    <button class="stock-adjust__btn" onclick="PageStok.adjustStok(${p.id}, 1)">+</button>
                  </div>
                </td>
                <td>${p.minStok}</td>
                <td>${getStockBadge(p.stok, p.minStok)}</td>
                <td><button class="btn btn--ghost btn--sm" onclick="PageStok.openTambahStokProduk(${p.id})">📥 Restok</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  renderMutasi() {
    const container = document.getElementById('stok-tab-content');
    const logs = [...Store.stockLogs].sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));

    container.innerHTML = `
      <div class="table-container">
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr>
              <th>Tanggal</th><th>Produk</th><th>Tipe</th><th>Jumlah</th><th>Keterangan</th>
            </tr></thead>
            <tbody>
              ${logs.length > 0 ? logs.map(l => {
      const p = Store.getProduct(l.produkId);
      return `<tr>
                  <td>${formatTanggal(l.tanggal)}</td>
                  <td style="font-weight:600">${p ? p.nama : 'Produk #' + l.produkId}</td>
                  <td><span class="badge ${l.tipe === 'masuk' ? 'badge--success' : 'badge--danger'} badge--dot">${l.tipe === 'masuk' ? 'Masuk' : 'Keluar'}</span></td>
                  <td style="font-weight:600;color:${l.tipe === 'masuk' ? 'var(--color-success)' : 'var(--color-danger)'}">${l.tipe === 'masuk' ? '+' : '−'}${l.jumlah}</td>
                  <td style="color:var(--color-text-muted)">${l.keterangan}</td>
                </tr>`;
    }).join('') : '<tr><td colspan="5" class="empty-state" style="padding:40px">Belum ada log mutasi stok</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  adjustStok(id, delta) {
    const p = Store.getProduct(id);
    if (!p) return;
    if (p.stok + delta < 0) { Toast.warning('Peringatan', 'Stok tidak boleh kurang dari 0'); return; }
    p.stok += delta;
    Store.stockLogs.unshift({
      id: Store.nextId(Store.stockLogs),
      tanggal: new Date().toISOString().split('T')[0],
      produkId: id,
      tipe: delta > 0 ? 'masuk' : 'keluar',
      jumlah: Math.abs(delta),
      keterangan: delta > 0 ? 'Penyesuaian manual (+)' : 'Penyesuaian manual (−)',
    });
    Store.save();
    this.render();
    Sidebar.updateBadges();
  },

  openTambahStok() {
    Modal.open('Tambah Stok Masuk', `
      <div class="form-group">
        <label class="form-label">Pilih Produk</label>
        <select class="form-select" id="f-produk">
          ${Store.products.map(p => `<option value="${p.id}">${p.nama} (Stok: ${p.stok})</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label class="form-label">Jumlah Masuk</label><input class="form-input" id="f-jumlah" type="number" placeholder="0" min="1"></div>
      <div class="form-group"><label class="form-label">Keterangan</label><input class="form-input" id="f-ket" placeholder="misal: Restok supplier"></div>
    `, `
      <button class="btn btn--outline" onclick="Modal.close()">Batal</button>
      <button class="btn btn--primary" onclick="PageStok.simpanStokMasuk()">Simpan</button>
    `);
  },

  openTambahStokProduk(id) {
    const p = Store.getProduct(id);
    if (!p) return;
    Modal.open(`Restok — ${p.nama}`, `
      <div style="margin-bottom:16px;padding:12px;background:var(--color-bg);border-radius:8px">
        <div style="font-size:13px;color:var(--color-text-faint)">Stok saat ini</div>
        <div style="font-size:24px;font-weight:700">${p.stok} <span style="font-size:13px;color:var(--color-text-faint)">unit</span></div>
      </div>
      <div class="form-group"><label class="form-label">Jumlah Masuk</label><input class="form-input" id="f-jumlah" type="number" placeholder="0" min="1"></div>
      <div class="form-group"><label class="form-label">Keterangan</label><input class="form-input" id="f-ket" value="Restok supplier"></div>
      <input type="hidden" id="f-produk-id" value="${id}">
    `, `
      <button class="btn btn--outline" onclick="Modal.close()">Batal</button>
      <button class="btn btn--primary" onclick="PageStok.simpanStokMasukById()">Simpan</button>
    `);
  },

  simpanStokMasuk() {
    const produkId = parseInt(document.getElementById('f-produk').value);
    const jumlah = parseInt(document.getElementById('f-jumlah').value);
    const ket = document.getElementById('f-ket').value || 'Restok';
    if (!jumlah || jumlah <= 0) { Toast.warning('Peringatan', 'Jumlah harus lebih dari 0'); return; }
    const p = Store.getProduct(produkId);
    if (!p) return;
    p.stok += jumlah;
    Store.stockLogs.unshift({ id: Store.nextId(Store.stockLogs), tanggal: new Date().toISOString().split('T')[0], produkId, tipe: 'masuk', jumlah, keterangan: ket });
    Store.save(); Modal.close(); this.render(); Sidebar.updateBadges();
    Toast.success('Stok Ditambah', `${p.nama}: +${jumlah} unit`);
  },

  simpanStokMasukById() {
    const produkId = parseInt(document.getElementById('f-produk-id').value);
    const jumlah = parseInt(document.getElementById('f-jumlah').value);
    const ket = document.getElementById('f-ket').value || 'Restok';
    if (!jumlah || jumlah <= 0) { Toast.warning('Peringatan', 'Jumlah harus lebih dari 0'); return; }
    const p = Store.getProduct(produkId);
    if (!p) return;
    p.stok += jumlah;
    Store.stockLogs.unshift({ id: Store.nextId(Store.stockLogs), tanggal: new Date().toISOString().split('T')[0], produkId, tipe: 'masuk', jumlah, keterangan: ket });
    Store.save(); Modal.close(); this.render(); Sidebar.updateBadges();
    Toast.success('Stok Ditambah', `${p.nama}: +${jumlah} unit`);
  },
};
