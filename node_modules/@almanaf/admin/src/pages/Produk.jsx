import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';

// Sample product data matching the HTML template
const sampleProducts = [
  {
    id: 1,
    nama: 'Headphone Premium X-Pro 2024',
    kategori: 'Elektronik',
    deskripsi: 'Premium wireless headphones',
    hargaModal: 1800000,
    hargaRetail: 2450000,
    hargaReseller: 2100000,
    stok: 15,
    minStok: 5,
    gambar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA25NF7shHP92OMtIvL21Y6a3bfPEJejLJN_r8RdNSTv12C__rtJxbQrArXRGX6x-LVLT4eCpiX8LvIPi-4_IqcgvBzygq3TdUf1GCUYeEIkw1nZkLVMKZbBn9J0axQpPIrLBp4QsKwHJOmbgq__nGX1IOX3Rvc_0kR7E9q-ZKC6xuQLyobJEQ9CdTBGydvRt0pYr4VaBIovAfm4iQx0HulsM48Msy5qmehSOur4nFD25wFZMFTEeWzBO-5WoPDCrM43Pdlx6B4e8U',
  },
  {
    id: 2,
    nama: 'Smartwatch Minimalis Seri 4',
    kategori: 'Aksesoris',
    deskripsi: 'Modern smartwatch with minimal design',
    hargaModal: 900000,
    hargaRetail: 1299000,
    hargaReseller: 1100000,
    stok: 3,
    minStok: 5,
    gambar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsER7avEz3lPPgt-u04U6AuUMPZsJWDU5_r94_Nm6J8WGCBwm_T7Dn9_HE61woFcXmmtnVrpXfcPC06ul28GT1RpxQww5yrNTlwTvpedyvPtfeYxC6hT2snXmH20qmwTZ4tgnwFFsdQRSGn9cu5hrmnoa-dsoF5k3op_g3McmnGq0L-_yCv807QcVryrpb7HuThXJu6Tee4TM2zxMkwtlDcJhcZOQTy2vSLr_81zz_13DGWp0i8nQKnI9SKbyIg54G8O1JXBi5Pjo',
  },
  {
    id: 3,
    nama: 'Sepatu Lari Elite Merah',
    kategori: 'Pakaian',
    deskripsi: 'Premium red running shoes',
    hargaModal: 1200000,
    hargaRetail: 1850000,
    hargaReseller: 1500000,
    stok: 0,
    minStok: 5,
    gambar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHWoeZcytjoe95i7YEr14G-5HqkJCJnWG3LECLDjWNKEvFXOjNkCIA1cgSYOn2kcfzOl0Vml30YCS-o-fSPrdyp48tUZ6shMBDZuNlNj_7RefgQg3LDpATMI-XXwxsIQZnYm59lYnN8nYkEpfmTodC54oyQUNCS-NGf-cUsruqLt5b9oMf2STedlr79XQBhPdY7GqsHkpEtlM3BOQsqdbANWDaroZbdc3xy49i-8OPWReSg8u_Libo3xSWkbP-wQ2vXItxFJiPmro',
  },
  {
    id: 4,
    nama: 'Kamera Analog Klasik F-Series',
    kategori: 'Kamera',
    deskripsi: 'Vintage classic film camera',
    hargaModal: 2500000,
    hargaRetail: 3500000,
    hargaReseller: 3000000,
    stok: 8,
    minStok: 3,
    gambar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1OnHnzCQydi8saefzRJTrY849UeIVG3kf-HkG__lllPspq0zC-DVXsmFi2eLTeTF34MqNhxpGAlJT_NQP4zY5pukCxV-Qolc0uJBDmuoBoNlOYGqZ-BIrTSpIjQ-xarOwZbsBre9FGc1NwXkscTNVwG9cjgu8Hlebrbn4exdHd_loElsUHOP79SlQ7yeS3oMa6Vo95byNToAbkfLlY6_ZRnoP7WRg0_FJ9MXuPLZQmmjZiJoa7LYc9AG4cZhhab_DGy0nxwr1D-w',
  },
  {
    id: 5,
    nama: 'Koko Premium Al-Hakim',
    kategori: 'Koko',
    deskripsi: 'Bahan katun premium, jahitan rapi',
    hargaModal: 120000,
    hargaRetail: 199000,
    hargaReseller: 159000,
    stok: 10,
    minStok: 5,
    gambar: '',
  },
  {
    id: 6,
    nama: 'Gamis Aisyah Exclusive',
    kategori: 'Gamis',
    deskripsi: 'Gamis syari bahan wolfis premium',
    hargaModal: 180000,
    hargaRetail: 299000,
    hargaReseller: 239000,
    stok: 8,
    minStok: 3,
    gambar: '',
  },
  {
    id: 7,
    nama: 'Sarung Tenun Jaquard',
    kategori: 'Sarung',
    deskripsi: 'Sarung tenun motif jaquard eksklusif',
    hargaModal: 85000,
    hargaRetail: 149000,
    hargaReseller: 119000,
    stok: 15,
    minStok: 5,
    gambar: '',
  },
  {
    id: 8,
    nama: 'Mukena Travelling Silk',
    kategori: 'Mukena',
    deskripsi: 'Mukena travel bahan parasut premium',
    hargaModal: 95000,
    hargaRetail: 175000,
    hargaReseller: 140000,
    stok: 3,
    minStok: 5,
    gambar: '',
  },
];

const ITEMS_PER_PAGE = 4;

export default function Produk() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return sampleProducts;
    const q = searchQuery.toLowerCase();
    return sampleProducts.filter(
      (p) =>
        p.nama.toLowerCase().includes(q) ||
        p.kategori.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = (product) => {
    console.log('Edit product:', product);
  };

  const handleDelete = (product) => {
    console.log('Delete product:', product);
  };

  return (
    <main className="flex-1 p-md md:p-lg lg:p-xl bg-background max-w-[1440px] mx-auto w-full">
      {/* Page Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-md mb-lg animate-fade-in-up">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">Manajemen Produk</h2>
          <p className="text-on-surface-variant mt-1">
            Kelola inventaris, harga, dan ketersediaan produk Anda.
          </p>
        </div>
        <div className="flex items-center gap-md w-full md:w-auto">
          {/* Mobile Search */}
          <div className="relative flex-1 md:hidden">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg py-2 pl-9 pr-4 text-body-md focus:outline-none focus:border-secondary transition-all"
              placeholder="Cari..."
            />
          </div>
          <button className="bg-primary text-on-primary px-lg py-2.5 rounded-lg font-title-md text-title-md flex items-center gap-2 shadow-sm hover:bg-primary-container transition-colors active:scale-95 whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Tambah Produk
          </button>
        </div>
      </div>

      {/* Products Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-lg stagger-children">
        {paginatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {/* Empty State */}
      {paginatedProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-xxl text-on-surface-variant">
          <span className="material-symbols-outlined text-[64px] mb-md opacity-30">
            inventory_2
          </span>
          <p className="font-title-md text-title-md">Tidak ada produk ditemukan</p>
          <p className="text-body-md mt-xs">Coba ubah kata kunci pencarian Anda.</p>
        </div>
      )}

      {/* Pagination */}
      {filteredProducts.length > ITEMS_PER_PAGE && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredProducts.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={handlePageChange}
        />
      )}
    </main>
  );
}
