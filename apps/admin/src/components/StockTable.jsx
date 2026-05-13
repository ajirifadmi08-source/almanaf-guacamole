import React from 'react';

const lowStockItems = [
  { nama: 'Madu Hitam Pahit', kategori: 'Herbal', stok: '5 Botol', severity: 'error' },
  { nama: 'Sabun Zaitun', kategori: 'Kosmetik', stok: '12 Pcs', severity: 'error' },
  { nama: 'Habbatussauda Kapsul', kategori: 'Herbal', stok: '20 Botol', severity: 'warning' },
];

function StockBadge({ stok, severity }) {
  const isError = severity === 'error';
  return (
    <span
      className={`inline-flex items-center gap-1 font-label-sm text-label-sm px-2 py-1 rounded-full ${
        isError
          ? 'bg-error-container text-on-error-container'
          : 'bg-secondary-container text-on-secondary-container'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isError ? 'bg-error' : 'bg-secondary'}`}
      />
      {stok}
    </span>
  );
}

export default function StockTable() {
  return (
    <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-md lg:p-lg shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-md border-b border-surface-variant pb-sm">
        <h3 className="font-title-lg text-title-lg text-on-surface flex items-center gap-sm">
          <span className="material-symbols-outlined text-error">warning</span>
          Stok Menipis
        </h3>
        <a href="#" className="font-label-md text-label-md text-primary hover:underline">
          Lihat Semua
        </a>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low border-y border-surface-variant">
              <th className="font-label-md text-label-md text-on-surface-variant py-3 px-4 uppercase">
                Nama Produk
              </th>
              <th className="font-label-md text-label-md text-on-surface-variant py-3 px-4 uppercase">
                Kategori
              </th>
              <th className="font-label-md text-label-md text-on-surface-variant py-3 px-4 uppercase">
                Sisa Stok
              </th>
              <th className="font-label-md text-label-md text-on-surface-variant py-3 px-4 uppercase text-right">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {lowStockItems.map((item, idx) => (
              <tr
                key={idx}
                className={`hover:bg-surface-container-lowest transition-colors ${
                  idx < lowStockItems.length - 1 ? 'border-b border-surface-variant' : ''
                }`}
              >
                <td className="py-3 px-4 font-body-md text-body-md font-medium text-on-surface">
                  {item.nama}
                </td>
                <td className="py-3 px-4 font-body-md text-body-md text-on-surface-variant">
                  {item.kategori}
                </td>
                <td className="py-3 px-4">
                  <StockBadge stok={item.stok} severity={item.severity} />
                </td>
                <td className="py-3 px-4 text-right">
                  <button className="font-label-md text-label-md text-primary border border-primary px-3 py-1 rounded hover:bg-primary hover:text-on-primary transition-colors">
                    Restock
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
