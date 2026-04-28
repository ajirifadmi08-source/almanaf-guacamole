/* ========================================
   AL MANAF — Produk Page
   ======================================== */

const PageProduk = {
  searchTerm: '',
  filterKategori: '',

  render() {
    const el = document.getElementById('main-content');
    const filtered = this.getFiltered();
    const categories = [...new Set(Store.products.map(p => p.kategori))];

    el.innerHTML = `
      <div class="page-header">
        <div class="page-header__left">
          <h1>Produk</h1>
          <p>Kelola katalog produk Al Manaf (${Store.products.length} produk)</p>
        </div>
        <div class="page-header__actions">
          <button class="btn btn--primary" onclick="PageProduk.openAdd()">+ Tambah Produk</button>
        </div>
      </div>

      <div class="filter-bar">
        <div class="search-bar">
          <span class="search-bar__icon">🔍</span>
          <input class="search-bar__input" placeholder="Cari produk..." id="produk-search" value="${this.searchTerm}" oninput="PageProduk.onSearch(this.value)">
        </div>
        <select class="form-select" style="width:auto;padding:10px 36px 10px 12px" id="produk-filter" onchange="PageProduk.onFilter(this.value)">
          <option value="">Semua Kategori</option>
          ${categories.map(c => `<option value="${c}" ${this.filterKategori === c ? 'selected' : ''}>${c}</option>`).join('')}
        </select>
      </div>

      ${filtered.length > 0 ? `
        <div class="product-grid">
          ${filtered.map((p, idx) => {
            const emoji = productEmojis[p.kategori] || '📦';
            const grad = productGradients[idx % productGradients.length];
            return `
              <div class="product-card">
                <div class="product-card__image" style="background:${grad}">
                  <span>${emoji}</span>
                  <span class="product-card__stock-badge">${getStockBadge(p.stok, p.minStok)}</span>
                </div>
                <div class="product-card__body">
                  <div class="product-card__name">${p.nama}</div>
                  <div class="product-card__category">${p.kategori}</div>
                  <div class="product-card__prices">
                    <div class="product-card__price">
                      <span class="product-card__price-label">Modal</span>
                      <span class="product-card__price-value product-card__price-value--modal">${formatRupiah(p.hargaModal)}</span>
                    </div>
                    <div class="product-card__price">
                      <span class="product-card__price-label">Retail</span>
                      <span class="product-card__price-value product-card__price-value--retail">${formatRupiah(p.hargaRetail)}</span>
                    </div>
                    <div class="product-card__price">
                      <span class="product-card__price-label">Reseller</span>
                      <span class="product-card__price-value product-card__price-value--reseller">${formatRupiah(p.hargaReseller)}</span>
                    </div>
                  </div>
                  <div style="font-size:12px;color:var(--color-text-faint)">Stok: ${p.stok} unit</div>
                </div>
                <div class="product-card__footer">
                  <button class="btn btn--ghost btn--sm" onclick="PageProduk.openEdit(${p.id})">✏️ Edit</button>
                  <button class="btn btn--danger btn--sm" onclick="PageProduk.hapus(${p.id})">🗑️ Hapus</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <div class="empty-state__icon">📦</div>
          <div class="empty-state__title">Tidak ada produk ditemukan</div>
          <div class="empty-state__text">Coba ubah filter atau tambah produk baru</div>
          <button class="btn btn--primary" onclick="PageProduk.openAdd()">+ Tambah Produk</button>
        </div>
      `}
    `;
  },

  getFiltered() {
    return Store.products.filter(p => {
      const matchSearch = !this.searchTerm || p.nama.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchKat = !this.filterKategori || p.kategori === this.filterKategori;
      return matchSearch && matchKat;
    });
  },

  onSearch(val) { this.searchTerm = val; this.render(); },
  onFilter(val) { this.filterKategori = val; this.render(); },

  openAdd() {
    const categories = ['Koko', 'Gamis', 'Sarung', 'Aksesoris', 'Mukena', 'Lainnya'];
    Modal.open('Tambah Produk Baru', `
      <div class="form-group"><label class="form-label">Nama Produk</label><input class="form-input" id="f-nama" placeholder="Nama produk"></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Kategori</label><select class="form-select" id="f-kategori">${categories.map(c => `<option value="${c}">${c}</option>`).join('')}</select></div>
        <div class="form-group"><label class="form-label">Stok Awal</label><input class="form-input" id="f-stok" type="number" placeholder="0"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Harga Modal</label><input class="form-input" id="f-modal" type="number" placeholder="0"></div>
        <div class="form-group"><label class="form-label">Min. Stok (Alert)</label><input class="form-input" id="f-minstok" type="number" placeholder="5" value="5"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Harga Retail</label><input class="form-input" id="f-retail" type="number" placeholder="0"></div>
        <div class="form-group"><label class="form-label">Harga Reseller</label><input class="form-input" id="f-reseller" type="number" placeholder="0"></div>
      </div>
      <div class="form-group"><label class="form-label">Deskripsi</label><textarea class="form-textarea" id="f-desk" placeholder="Deskripsi singkat"></textarea></div>
    `, `
      <button class="btn btn--outline" onclick="Modal.close()">Batal</button>
      <button class="btn btn--primary" onclick="PageProduk.simpanBaru()">Simpan Produk</button>
    `);
  },

  simpanBaru() {
    const nama = document.getElementById('f-nama').value.trim();
    if (!nama) { Toast.warning('Peringatan', 'Nama produk wajib diisi'); return; }
    Store.products.push({
      id: Store.nextId(Store.products),
      nama,
      kategori: document.getElementById('f-kategori').value,
      deskripsi: document.getElementById('f-desk').value,
      hargaModal: parseInt(document.getElementById('f-modal').value) || 0,
      hargaRetail: parseInt(document.getElementById('f-retail').value) || 0,
      hargaReseller: parseInt(document.getElementById('f-reseller').value) || 0,
      stok: parseInt(document.getElementById('f-stok').value) || 0,
      minStok: parseInt(document.getElementById('f-minstok').value) || 5,
      gambar: '',
    });
    Store.save();
    Modal.close();
    this.render();
    Sidebar.updateBadges();
    Toast.success('Berhasil', `Produk "${nama}" telah ditambahkan`);
  },

  openEdit(id) {
    const p = Store.getProduct(id);
    if (!p) return;
    const categories = ['Koko', 'Gamis', 'Sarung', 'Aksesoris', 'Mukena', 'Lainnya'];
    Modal.open('Edit Produk', `
      <div class="form-group"><label class="form-label">Nama Produk</label><input class="form-input" id="f-nama" value="${p.nama}"></div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Kategori</label><select class="form-select" id="f-kategori">${categories.map(c => `<option value="${c}" ${p.kategori === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
        <div class="form-group"><label class="form-label">Min. Stok</label><input class="form-input" id="f-minstok" type="number" value="${p.minStok}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Harga Modal</label><input class="form-input" id="f-modal" type="number" value="${p.hargaModal}"></div>
        <div class="form-group"><label class="form-label">Harga Retail</label><input class="form-input" id="f-retail" type="number" value="${p.hargaRetail}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Harga Reseller</label><input class="form-input" id="f-reseller" type="number" value="${p.hargaReseller}"></div>
        <div class="form-group"></div>
      </div>
      <div class="form-group"><label class="form-label">Deskripsi</label><textarea class="form-textarea" id="f-desk">${p.deskripsi || ''}</textarea></div>
    `, `
      <button class="btn btn--outline" onclick="Modal.close()">Batal</button>
      <button class="btn btn--primary" onclick="PageProduk.simpanEdit(${id})">Simpan Perubahan</button>
    `);
  },

  simpanEdit(id) {
    const p = Store.getProduct(id);
    if (!p) return;
    p.nama = document.getElementById('f-nama').value.trim() || p.nama;
    p.kategori = document.getElementById('f-kategori').value;
    p.hargaModal = parseInt(document.getElementById('f-modal').value) || 0;
    p.hargaRetail = parseInt(document.getElementById('f-retail').value) || 0;
    p.hargaReseller = parseInt(document.getElementById('f-reseller').value) || 0;
    p.minStok = parseInt(document.getElementById('f-minstok').value) || 5;
    p.deskripsi = document.getElementById('f-desk').value;
    Store.save();
    Modal.close();
    this.render();
    Sidebar.updateBadges();
    Toast.success('Berhasil', `Produk "${p.nama}" telah diperbarui`);
  },

  hapus(id) {
    const p = Store.getProduct(id);
    if (!p) return;
    if (!confirm(`Hapus produk "${p.nama}"?`)) return;
    Store.products = Store.products.filter(x => x.id !== id);
    Store.save();
    this.render();
    Sidebar.updateBadges();
    Toast.success('Dihapus', `Produk "${p.nama}" telah dihapus`);
  },
};
