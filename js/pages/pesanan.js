/* ========================================
   AL MANAF — Pesanan Page
   ======================================== */

const PagePesanan = {
  filterStatus: '',

  render() {
    const el = document.getElementById('main-content');
    const filtered = this.filterStatus ? Store.orders.filter(o => o.status === this.filterStatus) : Store.orders;

    el.innerHTML = `
      <div class="page-header">
        <div class="page-header__left">
          <h1>Pesanan</h1>
          <p>Kelola semua pesanan masuk (${Store.orders.length} pesanan)</p>
        </div>
        <div class="page-header__actions">
          <button class="btn btn--primary" onclick="PagePesanan.openBuat()">+ Buat Pesanan</button>
        </div>
      </div>

      <div class="filter-bar">
        <button class="tab ${!this.filterStatus ? 'active' : ''}" onclick="PagePesanan.setFilter('')">Semua</button>
        <button class="tab ${this.filterStatus==='pending' ? 'active' : ''}" onclick="PagePesanan.setFilter('pending')">Pending</button>
        <button class="tab ${this.filterStatus==='proses' ? 'active' : ''}" onclick="PagePesanan.setFilter('proses')">Proses</button>
        <button class="tab ${this.filterStatus==='selesai' ? 'active' : ''}" onclick="PagePesanan.setFilter('selesai')">Selesai</button>
        <button class="tab ${this.filterStatus==='batal' ? 'active' : ''}" onclick="PagePesanan.setFilter('batal')">Batal</button>
      </div>

      ${filtered.length > 0 ? `
      <div class="table-container">
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr>
              <th>ID Order</th><th>Tanggal</th><th>Customer</th><th>Reseller</th><th>Item</th><th>Total</th><th>Status</th><th>Aksi</th>
            </tr></thead>
            <tbody>
              ${filtered.map(o => {
                const r = o.resellerId ? Store.getReseller(o.resellerId) : null;
                return `<tr>
                  <td style="font-weight:600;color:var(--color-accent)">${o.id}</td>
                  <td>${formatTanggal(o.tanggal)}</td>
                  <td>${o.customer}</td>
                  <td>${r ? r.nama : '<span class="text-muted">—</span>'}</td>
                  <td>${o.items.reduce((s, i) => s + i.qty, 0)} item</td>
                  <td style="font-weight:600">${formatRupiah(o.total)}</td>
                  <td>${getStatusBadge(o.status)}</td>
                  <td class="data-table__actions">
                    <button class="btn btn--ghost btn--sm" onclick="PagePesanan.openDetail('${o.id}')" title="Detail">👁️</button>
                    ${o.status === 'pending' ? `<button class="btn btn--ghost btn--sm" onclick="PagePesanan.updateStatus('${o.id}','proses')" title="Proses">▶️</button>` : ''}
                    ${o.status === 'proses' ? `<button class="btn btn--ghost btn--sm" onclick="PagePesanan.updateStatus('${o.id}','selesai')" title="Selesai">✅</button>` : ''}
                  </td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
      ` : `
        <div class="empty-state">
          <div class="empty-state__icon">🛒</div>
          <div class="empty-state__title">Tidak ada pesanan</div>
          <div class="empty-state__text">Belum ada pesanan dengan filter ini</div>
        </div>
      `}
    `;
  },

  setFilter(status) { this.filterStatus = status; this.render(); },

  openDetail(id) {
    const o = Store.getOrder(id);
    if (!o) return;
    const r = o.resellerId ? Store.getReseller(o.resellerId) : null;
    const steps = ['pending', 'proses', 'selesai'];
    const currentIdx = steps.indexOf(o.status);

    Modal.open(`Detail Pesanan ${o.id}`, `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
        <div><span style="font-size:12px;color:var(--color-text-faint)">Customer</span><div style="font-weight:600">${o.customer}</div></div>
        <div><span style="font-size:12px;color:var(--color-text-faint)">Tanggal</span><div style="font-weight:600">${formatTanggal(o.tanggal)}</div></div>
        <div><span style="font-size:12px;color:var(--color-text-faint)">Reseller</span><div style="font-weight:600">${r ? r.nama + ' (' + r.kodeReferral + ')' : '—'}</div></div>
        <div><span style="font-size:12px;color:var(--color-text-faint)">Status</span><div>${getStatusBadge(o.status)}</div></div>
      </div>
      <div class="divider"></div>
      <h4 style="margin-bottom:12px">Item Pesanan</h4>
      <table class="data-table" style="margin-bottom:16px">
        <thead><tr><th>Produk</th><th>Qty</th><th>Harga</th><th>Subtotal</th></tr></thead>
        <tbody>
          ${o.items.map(i => {
            const p = Store.getProduct(i.produkId);
            return `<tr><td>${p ? p.nama : 'Produk #' + i.produkId}</td><td>${i.qty}</td><td>${formatRupiah(i.harga)}</td><td style="font-weight:600">${formatRupiah(i.harga * i.qty)}</td></tr>`;
          }).join('')}
        </tbody>
      </table>
      <div style="text-align:right;font-size:18px;font-weight:700;color:var(--color-accent)">Total: ${formatRupiah(o.total)}</div>
      ${r ? `<div style="text-align:right;font-size:12px;color:var(--color-text-muted);margin-top:4px">Komisi reseller (${(Store.settings.commissionRate*100)}%): ${formatRupiah(o.total * Store.settings.commissionRate)}</div>` : ''}
      
      ${o.status !== 'batal' ? `
      <div class="divider"></div>
      <h4 style="margin-bottom:12px">Timeline</h4>
      <div class="order-timeline">
        ${steps.map((s, i) => `
          <div class="order-timeline__step ${i < currentIdx ? 'done' : i === currentIdx ? 'active' : ''}">
            <div class="order-timeline__label">${s.charAt(0).toUpperCase() + s.slice(1)}</div>
            <div class="order-timeline__date">${i <= currentIdx ? formatTanggal(o.tanggal) : '—'}</div>
          </div>
        `).join('')}
      </div>
      ` : ''}
    `, `<button class="btn btn--outline" onclick="Modal.close()">Tutup</button>`, 'lg');
  },

  updateStatus(id, newStatus) {
    const o = Store.getOrder(id);
    if (!o) return;
    o.status = newStatus;

    if (newStatus === 'selesai') {
      // Add finance entry
      const r = o.resellerId ? Store.getReseller(o.resellerId) : null;
      Store.finances.push({
        id: Store.nextId(Store.finances),
        tanggal: new Date().toISOString().split('T')[0],
        orderId: o.id,
        tipe: 'kredit',
        jumlah: o.total,
        keterangan: r ? `Penjualan via reseller ${r.nama}` : 'Penjualan langsung',
      });
      if (r) {
        const komisi = o.total * Store.settings.commissionRate;
        r.totalPenjualan += o.total;
        r.komisi += komisi;
        Store.finances.push({
          id: Store.nextId(Store.finances),
          tanggal: new Date().toISOString().split('T')[0],
          orderId: o.id,
          tipe: 'debit',
          jumlah: komisi,
          keterangan: `Komisi reseller ${r.nama} (${Store.settings.commissionRate*100}%)`,
        });
      }
    }

    Store.save();
    this.render();
    Sidebar.updateBadges();
    Toast.success('Status Diperbarui', `Pesanan ${id} → ${newStatus}`);
  },

  openBuat() {
    Modal.open('Buat Pesanan Baru', `
      <div class="form-group"><label class="form-label">Nama Customer</label><input class="form-input" id="f-customer" placeholder="Nama customer"></div>
      <div class="form-group">
        <label class="form-label">Reseller (opsional)</label>
        <select class="form-select" id="f-reseller">
          <option value="">— Tanpa Reseller —</option>
          ${Store.resellers.filter(r => r.status === 'aktif').map(r => `<option value="${r.id}">${r.nama} (${r.kodeReferral})</option>`).join('')}
        </select>
      </div>
      <div class="divider"></div>
      <h4 style="margin-bottom:12px">Pilih Produk</h4>
      <div id="order-items">
        ${Store.products.filter(p => p.stok > 0).map(p => `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;padding:8px;border-radius:8px;background:var(--color-bg)">
            <div style="flex:1">
              <div style="font-weight:600;font-size:13px">${p.nama}</div>
              <div style="font-size:11px;color:var(--color-text-faint)">${formatRupiah(p.hargaRetail)} · Stok: ${p.stok}</div>
            </div>
            <input type="number" class="form-input" style="width:60px;padding:6px;text-align:center" id="qty-${p.id}" min="0" max="${p.stok}" value="0">
          </div>
        `).join('')}
      </div>
    `, `
      <button class="btn btn--outline" onclick="Modal.close()">Batal</button>
      <button class="btn btn--primary" onclick="PagePesanan.simpanOrder()">Buat Pesanan</button>
    `, 'lg');
  },

  simpanOrder() {
    const customer = document.getElementById('f-customer').value.trim();
    if (!customer) { Toast.warning('Peringatan', 'Nama customer wajib diisi'); return; }
    const resellerId = parseInt(document.getElementById('f-reseller').value) || null;
    const items = [];
    Store.products.forEach(p => {
      const qtyEl = document.getElementById('qty-' + p.id);
      if (qtyEl) {
        const qty = parseInt(qtyEl.value) || 0;
        if (qty > 0) {
          const harga = resellerId ? p.hargaReseller : p.hargaRetail;
          items.push({ produkId: p.id, qty, harga });
        }
      }
    });
    if (items.length === 0) { Toast.warning('Peringatan', 'Pilih minimal 1 produk'); return; }

    const total = items.reduce((s, i) => s + i.harga * i.qty, 0);
    const order = {
      id: Store.nextOrderId(),
      tanggal: new Date().toISOString().split('T')[0],
      customer,
      resellerId,
      items,
      total,
      status: 'pending',
    };
    Store.orders.unshift(order);

    // Reduce stock + log
    items.forEach(i => {
      const p = Store.getProduct(i.produkId);
      if (p) {
        p.stok -= i.qty;
        Store.stockLogs.unshift({
          id: Store.nextId(Store.stockLogs),
          tanggal: order.tanggal,
          produkId: i.produkId,
          tipe: 'keluar',
          jumlah: i.qty,
          keterangan: `Pesanan ${order.id}`,
        });
      }
    });

    Store.save();
    Modal.close();
    this.render();
    Sidebar.updateBadges();
    Toast.success('Pesanan Dibuat', `${order.id} — ${formatRupiah(total)}`);
  },
};
