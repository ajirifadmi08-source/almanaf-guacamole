/* ========================================
   AL MANAF — Reseller Page
   ======================================== */

const PageReseller = {
  activeTab: 'daftar',

  render() {
    const el = document.getElementById('main-content');
    el.innerHTML = `
      <div class="page-header">
        <div class="page-header__left">
          <h1>Reseller</h1>
          <p>Kelola reseller dan pantau performa mereka</p>
        </div>
        <div class="page-header__actions">
          <button class="btn btn--primary" onclick="PageReseller.openTambah()">+ Tambah Reseller</button>
        </div>
      </div>

      <div class="tabs">
        <button class="tab ${this.activeTab === 'daftar' ? 'active' : ''}" onclick="PageReseller.setTab('daftar')">Daftar Reseller</button>
        <button class="tab ${this.activeTab === 'performa' ? 'active' : ''}" onclick="PageReseller.setTab('performa')">Performa</button>
      </div>

      <div id="reseller-tab-content"></div>
    `;

    if (this.activeTab === 'daftar') this.renderDaftar();
    else this.renderPerforma();
  },

  setTab(t) { this.activeTab = t; this.render(); },

  renderDaftar() {
    const container = document.getElementById('reseller-tab-content');
    container.innerHTML = `
      <div class="table-container">
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr>
              <th>Nama</th><th>Kode Referral</th><th>Tier</th><th>Total Penjualan</th><th>Komisi</th><th>Status</th><th>Aksi</th>
            </tr></thead>
            <tbody>
              ${Store.resellers.map(r => `<tr>
                <td>
                  <div style="font-weight:600">${r.nama}</div>
                  <div style="font-size:11px;color:var(--color-text-faint)">${r.email}</div>
                </td>
                <td><code style="background:var(--color-bg);padding:3px 8px;border-radius:4px;font-size:12px;color:var(--color-accent)">${r.kodeReferral}</code></td>
                <td>${getTierBadge(r.tier)}</td>
                <td style="font-weight:600">${formatRupiah(r.totalPenjualan)}</td>
                <td style="color:var(--color-success);font-weight:600">${formatRupiah(r.komisi)}</td>
                <td><span class="badge ${r.status === 'aktif' ? 'badge--success' : 'badge--neutral'} badge--dot">${r.status === 'aktif' ? 'Aktif' : 'Nonaktif'}</span></td>
                <td class="data-table__actions">
                  <button class="btn btn--ghost btn--sm" onclick="PageReseller.openDetail(${r.id})">👁️</button>
                  <button class="btn btn--ghost btn--sm" onclick="PageReseller.toggleStatus(${r.id})">${r.status === 'aktif' ? '⏸️' : '▶️'}</button>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  renderPerforma() {
    const container = document.getElementById('reseller-tab-content');
    const sorted = [...Store.resellers].sort((a, b) => b.totalPenjualan - a.totalPenjualan);
    const maxSales = Math.max(...sorted.map(r => r.totalPenjualan), 1);

    container.innerHTML = `
      <div class="grid grid-2">
        ${sorted.map((r, i) => `
          <div class="card card--hover">
            <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">
              <div style="width:48px;height:48px;border-radius:50%;background:var(--color-primary-glow);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:var(--color-primary-light)">${r.nama.charAt(0)}</div>
              <div style="flex:1">
                <div style="font-weight:600;font-size:15px">${r.nama}</div>
                <div style="font-size:12px;color:var(--color-text-faint)">${getTierBadge(r.tier)} · Bergabung ${formatTanggal(r.joinDate)}</div>
              </div>
              <div style="font-size:24px;font-weight:700;color:var(--color-accent)">#${i + 1}</div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
              <div><div style="font-size:11px;color:var(--color-text-faint);text-transform:uppercase">Penjualan</div><div style="font-weight:700;font-size:16px">${formatRupiah(r.totalPenjualan)}</div></div>
              <div><div style="font-size:11px;color:var(--color-text-faint);text-transform:uppercase">Komisi</div><div style="font-weight:700;font-size:16px;color:var(--color-success)">${formatRupiah(r.komisi)}</div></div>
            </div>
            <div style="background:var(--color-bg);border-radius:6px;height:8px;overflow:hidden">
              <div style="height:100%;width:${(r.totalPenjualan / maxSales * 100).toFixed(1)}%;background:linear-gradient(90deg,var(--color-primary),var(--color-accent));border-radius:6px;transition:width 0.5s ease"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  openDetail(id) {
    const r = Store.getReseller(id);
    if (!r) return;
    const orders = Store.orders.filter(o => o.resellerId === id);

    Modal.open(`Detail Reseller — ${r.nama}`, `
      <div style="text-align:center;margin-bottom:20px">
        <div style="width:64px;height:64px;border-radius:50%;background:var(--color-primary-glow);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:var(--color-primary-light);margin:0 auto 12px">${r.nama.charAt(0)}</div>
        <div style="font-size:18px;font-weight:700">${r.nama}</div>
        <div style="font-size:13px;color:var(--color-text-muted)">${r.email} · ${r.hp}</div>
        <div style="margin-top:8px">${getTierBadge(r.tier)}</div>
      </div>
      <div style="background:var(--color-bg);border-radius:10px;padding:16px;margin-bottom:20px;display:flex;align-items:center;justify-content:center;gap:8px">
        <span style="font-size:13px;color:var(--color-text-muted)">Kode Referral:</span>
        <code style="font-size:16px;font-weight:700;color:var(--color-accent)">${r.kodeReferral}</code>
        <button class="btn btn--ghost btn--sm" onclick="navigator.clipboard.writeText('${r.kodeReferral}');Toast.success('Disalin','Kode referral disalin ke clipboard')">📋</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px">
        <div class="card" style="text-align:center;padding:12px"><div style="font-size:18px;font-weight:700;color:var(--color-accent)">${formatRupiah(r.totalPenjualan)}</div><div style="font-size:11px;color:var(--color-text-faint)">Total Penjualan</div></div>
        <div class="card" style="text-align:center;padding:12px"><div style="font-size:18px;font-weight:700;color:var(--color-success)">${formatRupiah(r.komisi)}</div><div style="font-size:11px;color:var(--color-text-faint)">Total Komisi</div></div>
        <div class="card" style="text-align:center;padding:12px"><div style="font-size:18px;font-weight:700">${orders.length}</div><div style="font-size:11px;color:var(--color-text-faint)">Pesanan</div></div>
      </div>
      ${orders.length > 0 ? `
        <h4 style="margin-bottom:12px">Riwayat Pesanan</h4>
        <table class="data-table">
          <thead><tr><th>ID</th><th>Tanggal</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>${orders.map(o => `<tr><td style="color:var(--color-accent);font-weight:600">${o.id}</td><td>${formatTanggal(o.tanggal)}</td><td style="font-weight:600">${formatRupiah(o.total)}</td><td>${getStatusBadge(o.status)}</td></tr>`).join('')}</tbody>
        </table>
      ` : '<div class="empty-state" style="padding:20px"><div class="empty-state__text">Belum ada pesanan</div></div>'}
    `, `<button class="btn btn--outline" onclick="Modal.close()">Tutup</button>`, 'lg');
  },

  openTambah() {
    Modal.open('Tambah Reseller Baru', `
      <div class="form-group"><label class="form-label">Nama Lengkap</label><input class="form-input" id="f-nama" placeholder="Nama reseller"></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Email</label><input class="form-input" id="f-email" type="email" placeholder="email@contoh.com"></div>
        <div class="form-group"><label class="form-label">No. HP</label><input class="form-input" id="f-hp" placeholder="08xxxxxxxxxx"></div>
      </div>
      <div class="form-group"><label class="form-label">Tier Awal</label><select class="form-select" id="f-tier"><option value="bronze">🥉 Bronze</option><option value="silver">🥈 Silver</option><option value="gold">🥇 Gold</option></select></div>
    `, `
      <button class="btn btn--outline" onclick="Modal.close()">Batal</button>
      <button class="btn btn--primary" onclick="PageReseller.simpanBaru()">Daftarkan</button>
    `);
  },

  simpanBaru() {
    const nama = document.getElementById('f-nama').value.trim();
    if (!nama) { Toast.warning('Peringatan', 'Nama wajib diisi'); return; }
    const kode = 'REF-' + nama.split(' ')[0].toUpperCase();
    Store.resellers.push({
      id: Store.nextId(Store.resellers),
      nama,
      email: document.getElementById('f-email').value,
      hp: document.getElementById('f-hp').value,
      kodeReferral: kode,
      tier: document.getElementById('f-tier').value,
      status: 'aktif',
      totalPenjualan: 0,
      komisi: 0,
      joinDate: new Date().toISOString().split('T')[0],
    });
    Store.save();
    Modal.close();
    this.render();
    Toast.success('Berhasil', `Reseller "${nama}" terdaftar — Kode: ${kode}`);
  },

  toggleStatus(id) {
    const r = Store.getReseller(id);
    if (!r) return;
    r.status = r.status === 'aktif' ? 'nonaktif' : 'aktif';
    Store.save();
    this.render();
    Sidebar.updateBadges();
    Toast.info('Status Diubah', `${r.nama} → ${r.status}`);
  },
};
