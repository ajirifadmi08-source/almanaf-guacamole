import React, { useState } from 'react';

const resellersData = [
  {
    id: 'RSL-001',
    nama: 'Budi Santoso',
    tier: 'gold',
    totalPenjualan: 125000000,
    komisi: 12500000,
    status: 'aktif',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnho7_6VZeuB_gp_YwrX5EfaAbtP7mLFmHk7si70VxN4UUxCYyjFmhGuHJ5eRcp5HU8drWpnX7AnGcfItvFCszIDBCeYM5Ogo9X8uhe0c7mSmJHTuO-RV0or0aUrMhSEr7Mv6PyzTTDtzAT8Vg4cyYFPdUX499tMS4Ik2bBdErj3y3Mmi93dUjYft3M3CXYRvMmuI_-uMvhhfqAt1k5r-r1H-2CuvP4NdMk982xzVvz1DPibT9RhzVjL-ks_ahyNGMRbopGDaYbRE',
  },
  {
    id: 'RSL-042',
    nama: 'Siti Aminah',
    tier: 'silver',
    totalPenjualan: 45500000,
    komisi: 3185000,
    status: 'aktif',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2Wl5J_9P7S0tztTYZ8riEgrpyL-QfKdVYBU0NROl0F_BWk0FRl8_d4XKPKwBSM3n-X2pVr90j7R82HwGGE8khZTDe9ZbrK5Fw09MpT1Pd4jL7fdMGBhywn3kgIkBTzcf64f4DXHgbMp8DF0D0FHhQvb7w7dZW3lFQMbVCyqwh5LMKCl-hAeIBGwms9e9Tqr3c4yAPRhZsSnpsp-9i1zcYmCcRS69Hz2nLCSUMWAOn1Mpo3yNXBSvP729JZ4IR4dDWjdff-jDlhFE',
  },
  {
    id: 'RSL-089',
    nama: 'Ahmad Jaelani',
    tier: 'bronze',
    totalPenjualan: 12000000,
    komisi: 600000,
    status: 'nonaktif',
    avatar: null,
  },
  {
    id: 'RSL-103',
    nama: 'Dewi Lestari',
    tier: 'bronze',
    totalPenjualan: 8200000,
    komisi: 410000,
    status: 'aktif',
    avatar: null,
  },
  {
    id: 'RSL-115',
    nama: 'Fajar Rahman',
    tier: 'silver',
    totalPenjualan: 67800000,
    komisi: 4746000,
    status: 'aktif',
    avatar: null,
  },
  {
    id: 'RSL-128',
    nama: 'Nurhaliza Putri',
    tier: 'gold',
    totalPenjualan: 198000000,
    komisi: 19800000,
    status: 'aktif',
    avatar: null,
  },
];

const tierConfig = {
  gold: {
    label: 'Gold',
    bg: 'bg-[#FFD700]',
    text: 'text-white',
    border: 'border-[#DAA520]',
  },
  silver: {
    label: 'Silver',
    bg: 'bg-[#C0C0C0]',
    text: 'text-[#333333]',
    border: 'border-[#A9A9A9]',
  },
  bronze: {
    label: 'Bronze',
    bg: 'bg-[#CD7F32]',
    text: 'text-white',
    border: 'border-[#8B4513]',
  },
};

function formatRupiah(num) {
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

function getInitials(name) {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
}

function TierBadge({ tier }) {
  const config = tierConfig[tier] || tierConfig.bronze;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label-md text-label-md font-bold shadow-sm border ${config.bg} ${config.text} ${config.border}`}
    >
      {config.label}
    </span>
  );
}

function StatusBadge({ status }) {
  const isActive = status === 'aktif';
  return (
    <div
      className={`inline-flex items-center gap-2 ${
        !isActive ? 'px-2 py-1 bg-surface-container-high rounded-full opacity-60' : ''
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500' : 'bg-red-500'}`}
      />
      <span className={`font-label-md text-label-md ${!isActive ? 'font-label-sm text-label-sm' : ''}`}>
        {isActive ? 'Aktif' : 'Nonaktif'}
      </span>
    </div>
  );
}

export default function Reseller() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalItems = 142; // Mock total
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const paginatedResellers = resellersData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <main className="flex-1 p-md md:p-lg lg:p-xl bg-surface-container-lowest max-w-[1440px] mx-auto w-full">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-md mb-lg animate-fade-in-up">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            Reseller Management
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Kelola data, performa, dan status reseller AlManaf.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-on-primary font-label-md text-label-md font-semibold px-6 py-3 rounded-lg border-t border-white/20 hover:bg-primary-container transition-colors shadow-[0_2px_4px_rgba(26,26,46,0.05)] active:scale-95 whitespace-nowrap">
          <span className="material-symbols-outlined">add</span>
          Tambah Reseller
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-lg stagger-children">
        {/* Total Reseller Aktif */}
        <div className="bg-surface border border-outline-variant rounded-xl p-lg shadow-[0_2px_4px_rgba(26,26,46,0.05)] flex items-center justify-between">
          <div>
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
              Total Reseller Aktif
            </p>
            <h2 className="font-display text-display text-primary mt-2">142</h2>
          </div>
          <div className="w-12 h-12 rounded-full bg-primary-fixed/30 flex items-center justify-center text-primary-container">
            <span className="material-symbols-outlined text-2xl">group</span>
          </div>
        </div>

        {/* Total Penjualan */}
        <div className="bg-surface border border-outline-variant rounded-xl p-lg shadow-[0_2px_4px_rgba(26,26,46,0.05)] flex items-center justify-between">
          <div>
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
              Total Penjualan (Bulan Ini)
            </p>
            <h2 className="font-headline-lg text-headline-lg text-primary mt-2">
              Rp 450.2M
            </h2>
          </div>
          <div className="w-12 h-12 rounded-full bg-secondary-container/30 flex items-center justify-center text-on-secondary-container">
            <span className="material-symbols-outlined text-2xl">
              account_balance_wallet
            </span>
          </div>
        </div>

        {/* Komisi Dicairkan */}
        <div className="bg-surface border border-outline-variant rounded-xl p-lg shadow-[0_2px_4px_rgba(26,26,46,0.05)] flex items-center justify-between">
          <div>
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
              Komisi Dicairkan
            </p>
            <h2 className="font-headline-lg text-headline-lg text-primary mt-2">
              Rp 32.5M
            </h2>
          </div>
          <div className="w-12 h-12 rounded-full bg-tertiary-fixed/30 flex items-center justify-center text-on-tertiary-fixed">
            <span className="material-symbols-outlined text-2xl">payments</span>
          </div>
        </div>
      </div>

      {/* Reseller Table Card */}
      <div className="bg-surface border border-outline-variant rounded-xl shadow-[0_2px_4px_rgba(26,26,46,0.05)] overflow-hidden animate-fade-in-up">
        {/* Table Header */}
        <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-bright">
          <h3 className="font-title-md text-title-md text-on-surface">Daftar Reseller</h3>
          <div className="flex gap-2">
            <button className="p-2 border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined">filter_list</span>
            </button>
            <button className="p-2 border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined">download</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f1f3f5] border-b border-outline-variant">
                <th className="py-3 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">
                  Nama Reseller
                </th>
                <th className="py-3 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold">
                  Tier
                </th>
                <th className="py-3 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold text-right">
                  Total Penjualan
                </th>
                <th className="py-3 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold text-right">
                  Komisi
                </th>
                <th className="py-3 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold text-center">
                  Status
                </th>
                <th className="py-3 px-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider font-semibold text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="font-body-md text-body-md text-on-surface divide-y divide-outline-variant/50">
              {paginatedResellers.map((reseller) => (
                <tr
                  key={reseller.id}
                  className="hover:bg-primary-fixed/5 transition-colors group"
                >
                  {/* Name + Avatar */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold overflow-hidden">
                        {reseller.avatar ? (
                          <img
                            alt="Profile"
                            src={reseller.avatar}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="font-label-md text-label-md">
                            {getInitials(reseller.nama)}
                          </span>
                        )}
                      </div>
                      <div>
                        <p className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">
                          {reseller.nama}
                        </p>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          ID: {reseller.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Tier */}
                  <td className="py-4 px-4">
                    <TierBadge tier={reseller.tier} />
                  </td>

                  {/* Total Penjualan */}
                  <td className="py-4 px-4 text-right font-medium">
                    {formatRupiah(reseller.totalPenjualan)}
                  </td>

                  {/* Komisi */}
                  <td className="py-4 px-4 text-right text-surface-tint font-medium">
                    {formatRupiah(reseller.komisi)}
                  </td>

                  {/* Status */}
                  <td className="py-4 px-4 text-center">
                    <StatusBadge status={reseller.status} />
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-md border-t border-outline-variant flex items-center justify-between bg-surface-bright">
          <p className="font-label-md text-label-md text-on-surface-variant">
            Menampilkan {(currentPage - 1) * itemsPerPage + 1}-
            {Math.min(currentPage * itemsPerPage, totalItems)} dari {totalItems} reseller
          </p>
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-outline-variant rounded-md text-on-surface-variant hover:bg-surface-container-high disabled:opacity-50 transition-colors"
            >
              Prev
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 border rounded-md font-semibold transition-colors ${
                  page === currentPage
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-outline-variant rounded-md text-on-surface-variant hover:bg-surface-container-high disabled:opacity-50 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
