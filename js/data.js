/* ========================================
   AL MANAF — Data Store
   ======================================== */

const Store = {
  _listeners: {},

  /* ---- Event System ---- */
  on(event, cb) {
    if (!this._listeners[event]) this._listeners[event] = [];
    this._listeners[event].push(cb);
  },
  emit(event, data) {
    (this._listeners[event] || []).forEach(cb => cb(data));
  },

  /* ---- Reseller Mode ---- */
  resellerMode: false,

  /* ---- Settings ---- */
  settings: {
    lowStockThreshold: 5,
    commissionRate: 0.20,
    currency: 'Rp',
  },

  /* ---- Products ---- */
  products: [
    { id: 1, nama: 'Koko Premium Al-Hakim', kategori: 'Koko', deskripsi: 'Bahan katun premium, jahitan rapi', hargaModal: 120000, hargaRetail: 199000, hargaReseller: 159000, stok: 10, minStok: 5, gambar: '' },
    { id: 2, nama: 'Gamis Aisyah Exclusive', kategori: 'Gamis', deskripsi: 'Gamis syari bahan wolfis premium', hargaModal: 180000, hargaRetail: 299000, hargaReseller: 239000, stok: 8, minStok: 3, gambar: '' },
    { id: 3, nama: 'Sarung Tenun Jaquard', kategori: 'Sarung', deskripsi: 'Sarung tenun motif jaquard eksklusif', hargaModal: 85000, hargaRetail: 149000, hargaReseller: 119000, stok: 15, minStok: 5, gambar: '' },
    { id: 4, nama: 'Peci Songkok Premium', kategori: 'Aksesoris', deskripsi: 'Peci hitam polos bahan beludru', hargaModal: 35000, hargaRetail: 65000, hargaReseller: 50000, stok: 25, minStok: 10, gambar: '' },
    { id: 5, nama: 'Mukena Travelling Silk', kategori: 'Mukena', deskripsi: 'Mukena travel bahan parasut premium', hargaModal: 95000, hargaRetail: 175000, hargaReseller: 140000, stok: 3, minStok: 5, gambar: '' },
    { id: 6, nama: 'Jubah Pria Al-Madani', kategori: 'Koko', deskripsi: 'Jubah pria lengan panjang bahan toyobo', hargaModal: 150000, hargaRetail: 259000, hargaReseller: 207000, stok: 0, minStok: 3, gambar: '' },
  ],

  /* ---- Resellers ---- */
  resellers: [
    { id: 1, nama: 'Ahmad Fauzi', email: 'ahmad@mail.com', hp: '081234567890', kodeReferral: 'REF-AHMAD', tier: 'gold', status: 'aktif', totalPenjualan: 15750000, komisi: 3150000, joinDate: '2025-08-15' },
    { id: 2, nama: 'Siti Nurhaliza', email: 'siti@mail.com', hp: '082345678901', kodeReferral: 'REF-SITI', tier: 'silver', status: 'aktif', totalPenjualan: 8200000, komisi: 1640000, joinDate: '2025-11-02' },
    { id: 3, nama: 'Budi Santoso', email: 'budi@mail.com', hp: '083456789012', kodeReferral: 'REF-BUDI', tier: 'bronze', status: 'aktif', totalPenjualan: 3500000, komisi: 700000, joinDate: '2026-01-20' },
    { id: 4, nama: 'Dewi Lestari', email: 'dewi@mail.com', hp: '084567890123', kodeReferral: 'REF-DEWI', tier: 'bronze', status: 'nonaktif', totalPenjualan: 1200000, komisi: 240000, joinDate: '2026-03-10' },
  ],

  /* ---- Orders ---- */
  orders: [
    { id: 'ORD-001', tanggal: '2026-04-28', customer: 'Hasan Ali', resellerId: 1, items: [{ produkId: 1, qty: 2, harga: 159000 }, { produkId: 4, qty: 3, harga: 50000 }], total: 468000, status: 'selesai' },
    { id: 'ORD-002', tanggal: '2026-04-27', customer: 'Fatimah Zahra', resellerId: null, items: [{ produkId: 2, qty: 1, harga: 299000 }], total: 299000, status: 'selesai' },
    { id: 'ORD-003', tanggal: '2026-04-27', customer: 'Rahman Hakim', resellerId: 2, items: [{ produkId: 3, qty: 2, harga: 119000 }, { produkId: 5, qty: 1, harga: 140000 }], total: 378000, status: 'proses' },
    { id: 'ORD-004', tanggal: '2026-04-26', customer: 'Aisyah Putri', resellerId: null, items: [{ produkId: 1, qty: 1, harga: 199000 }, { produkId: 2, qty: 1, harga: 299000 }], total: 498000, status: 'pending' },
    { id: 'ORD-005', tanggal: '2026-04-25', customer: 'Umar Faruq', resellerId: 3, items: [{ produkId: 4, qty: 5, harga: 50000 }], total: 250000, status: 'selesai' },
    { id: 'ORD-006', tanggal: '2026-04-24', customer: 'Zainab Husna', resellerId: 1, items: [{ produkId: 5, qty: 2, harga: 140000 }], total: 280000, status: 'batal' },
  ],

  /* ---- Stock Logs ---- */
  stockLogs: [
    { id: 1, tanggal: '2026-04-28', produkId: 1, tipe: 'keluar', jumlah: 2, keterangan: 'Pesanan ORD-001' },
    { id: 2, tanggal: '2026-04-27', produkId: 2, tipe: 'keluar', jumlah: 1, keterangan: 'Pesanan ORD-002' },
    { id: 3, tanggal: '2026-04-27', produkId: 3, tipe: 'keluar', jumlah: 2, keterangan: 'Pesanan ORD-003' },
    { id: 4, tanggal: '2026-04-26', produkId: 1, tipe: 'masuk', jumlah: 10, keterangan: 'Restok supplier' },
    { id: 5, tanggal: '2026-04-25', produkId: 4, tipe: 'keluar', jumlah: 5, keterangan: 'Pesanan ORD-005' },
    { id: 6, tanggal: '2026-04-24', produkId: 5, tipe: 'masuk', jumlah: 5, keterangan: 'Restok supplier' },
  ],

  /* ---- Finance Entries ---- */
  finances: [
    { id: 1, tanggal: '2026-04-28', orderId: 'ORD-001', tipe: 'kredit', jumlah: 468000, keterangan: 'Penjualan via reseller Ahmad' },
    { id: 2, tanggal: '2026-04-28', orderId: 'ORD-001', tipe: 'debit', jumlah: 93600, keterangan: 'Komisi reseller Ahmad (20%)' },
    { id: 3, tanggal: '2026-04-27', orderId: 'ORD-002', tipe: 'kredit', jumlah: 299000, keterangan: 'Penjualan langsung' },
    { id: 4, tanggal: '2026-04-27', orderId: 'ORD-003', tipe: 'kredit', jumlah: 378000, keterangan: 'Penjualan via reseller Siti' },
    { id: 5, tanggal: '2026-04-25', orderId: 'ORD-005', tipe: 'kredit', jumlah: 250000, keterangan: 'Penjualan via reseller Budi' },
  ],

  /* ---- Helpers ---- */
  getProduct(id) { return this.products.find(p => p.id === id); },
  getReseller(id) { return this.resellers.find(r => r.id === id); },
  getOrder(id) { return this.orders.find(o => o.id === id); },

  nextId(arr) {
    return arr.length ? Math.max(...arr.map(i => (typeof i.id === 'number' ? i.id : 0))) + 1 : 1;
  },

  nextOrderId() {
    const nums = this.orders.map(o => parseInt(o.id.replace('ORD-', '')));
    return 'ORD-' + String(Math.max(...nums, 0) + 1).padStart(3, '0');
  },

  /* ---- Stats ---- */
  getTotalPenjualan() {
    return this.orders.filter(o => o.status === 'selesai').reduce((s, o) => s + o.total, 0);
  },
  getTotalOrder() { return this.orders.length; },
  getActiveResellers() { return this.resellers.filter(r => r.status === 'aktif').length; },
  getLowStockProducts() { return this.products.filter(p => p.stok <= p.minStok); },

  /* ---- Persistence ---- */
  save() {
    try {
      localStorage.setItem('almanaf_data', JSON.stringify({
        products: this.products,
        resellers: this.resellers,
        orders: this.orders,
        stockLogs: this.stockLogs,
        finances: this.finances,
        resellerMode: this.resellerMode,
      }));
    } catch (e) { console.warn('Gagal menyimpan data:', e); }
  },

  load() {
    try {
      const data = JSON.parse(localStorage.getItem('almanaf_data'));
      if (data) {
        if (data.products) this.products = data.products;
        if (data.resellers) this.resellers = data.resellers;
        if (data.orders) this.orders = data.orders;
        if (data.stockLogs) this.stockLogs = data.stockLogs;
        if (data.finances) this.finances = data.finances;
        if (data.resellerMode !== undefined) this.resellerMode = data.resellerMode;
      }
    } catch (e) { console.warn('Gagal memuat data:', e); }
  },
};

/* ---- Format Helpers ---- */
function formatRupiah(num) {
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

function formatTanggal(str) {
  const d = new Date(str);
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getStockBadge(stok, minStok) {
  if (stok <= 0) return '<span class="badge badge--danger badge--dot">Habis</span>';
  if (stok <= minStok) return '<span class="badge badge--warning badge--dot">Menipis</span>';
  return '<span class="badge badge--success badge--dot">Tersedia</span>';
}

function getStatusBadge(status) {
  const map = {
    'pending': 'badge--warning',
    'proses': 'badge--info',
    'selesai': 'badge--success',
    'batal': 'badge--danger',
  };
  return `<span class="badge ${map[status] || 'badge--neutral'} badge--dot">${status.charAt(0).toUpperCase() + status.slice(1)}</span>`;
}

function getTierBadge(tier) {
  const map = {
    'bronze': { icon: '🥉', cls: 'tier-badge--bronze' },
    'silver': { icon: '🥈', cls: 'tier-badge--silver' },
    'gold': { icon: '🥇', cls: 'tier-badge--gold' },
  };
  const t = map[tier] || map.bronze;
  return `<span class="tier-badge ${t.cls}">${t.icon} ${tier.charAt(0).toUpperCase() + tier.slice(1)}</span>`;
}

/* ---- Product gradient colors ---- */
const productGradients = [
  'linear-gradient(135deg, #0B6E4F22, #0B6E4F44)',
  'linear-gradient(135deg, #D4A84322, #D4A84344)',
  'linear-gradient(135deg, #58A6FF22, #58A6FF44)',
  'linear-gradient(135deg, #F8514922, #F8514944)',
  'linear-gradient(135deg, #3FB95022, #3FB95044)',
  'linear-gradient(135deg, #D2992222, #D2992244)',
];

const productEmojis = {
  'Koko': '👔', 'Gamis': '👗', 'Sarung': '🧣', 'Aksesoris': '🧢', 'Mukena': '🧕', 'Lainnya': '📦'
};
