import React from 'react';

const stockStatusConfig = {
  tersedia: {
    label: 'Tersedia',
    dotClass: 'bg-surface-tint',
    badgeClass: 'bg-surface-container-lowest/90 border-outline-variant',
    textClass: 'text-on-surface',
  },
  menipis: {
    label: 'Menipis',
    dotClass: 'bg-secondary',
    badgeClass: 'bg-secondary-container/90 border-secondary/20',
    textClass: 'text-on-secondary-container',
  },
  habis: {
    label: 'Habis',
    dotClass: 'bg-error',
    badgeClass: 'bg-error-container/90 border-error/20',
    textClass: 'text-on-error-container',
  },
};

function getStockInfo(stok, minStok) {
  if (stok <= 0) return { ...stockStatusConfig.habis, detail: '' };
  if (stok <= minStok) return { ...stockStatusConfig.menipis, detail: ` (Sisa ${stok})` };
  return { ...stockStatusConfig.tersedia, detail: '' };
}

export default function ProductCard({ product, onEdit, onDelete }) {
  const { nama, kategori, hargaRetail, stok, minStok, gambar } = product;
  const stockInfo = getStockInfo(stok, minStok);
  const isOutOfStock = stok <= 0;

  const formattedPrice = 'Rp ' + Number(hargaRetail).toLocaleString('id-ID');

  return (
    <article
      className={`bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-[0_2px_4px_rgba(26,26,46,0.05)] flex flex-col hover:border-primary-fixed-dim transition-colors group ${
        isOutOfStock ? 'opacity-75 grayscale-[30%]' : ''
      }`}
    >
      {/* Product Image */}
      <div className="h-48 w-full relative bg-surface-container-low">
        {gambar ? (
          <img
            alt={nama}
            src={gambar}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-fixed/20 to-surface-container-low">
            <span className="material-symbols-outlined text-[64px] text-outline/40">
              inventory_2
            </span>
          </div>
        )}
        {/* Stock Badge */}
        <div
          className={`absolute top-sm right-sm backdrop-blur-sm px-2 py-1 rounded-md border flex items-center gap-1.5 ${stockInfo.badgeClass}`}
        >
          <span className={`w-2 h-2 rounded-full ${stockInfo.dotClass}`} />
          <span className={`font-label-sm text-label-sm ${stockInfo.textClass}`}>
            {stockInfo.label}{stockInfo.detail}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-md flex-1 flex flex-col">
        <div className="text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">
          {kategori}
        </div>
        <h3 className="font-title-md text-title-md text-on-surface mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {nama}
        </h3>
        <div className="font-headline-md text-headline-md text-primary mt-auto">
          {formattedPrice}
        </div>
      </div>

      {/* Actions */}
      <div className="border-t border-outline-variant px-md py-sm bg-surface-container-low/50 flex gap-sm">
        <button
          onClick={() => onEdit?.(product)}
          className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg border border-secondary text-secondary hover:bg-secondary/10 transition-colors font-label-md text-label-md"
        >
          <span className="material-symbols-outlined text-[16px]">edit</span> Edit
        </button>
        <button
          onClick={() => onDelete?.(product)}
          aria-label="Hapus"
          className="p-1.5 rounded-lg border border-error/30 text-error hover:bg-error-container transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">delete</span>
        </button>
      </div>
    </article>
  );
}
