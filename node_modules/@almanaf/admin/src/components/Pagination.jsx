import React from 'react';

export default function Pagination({ currentPage, totalPages, totalItems, itemsPerPage, onPageChange }) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  // Show max 3 page buttons around current
  const visiblePages = pages.filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1
  );

  return (
    <div className="mt-lg flex justify-between items-center border-t border-outline-variant pt-md">
      <span className="text-body-md text-on-surface-variant">
        Menampilkan {startItem}-{endItem} dari {totalItems} produk
      </span>
      <div className="flex gap-2">
        {/* Previous */}
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="w-10 h-10 flex items-center justify-center rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container disabled:opacity-50 transition-colors"
        >
          <span className="material-symbols-outlined">chevron_left</span>
        </button>

        {/* Page Numbers */}
        {visiblePages.map((page, idx) => (
          <React.Fragment key={page}>
            {idx > 0 && visiblePages[idx - 1] !== page - 1 && (
              <span className="w-10 h-10 flex items-center justify-center text-on-surface-variant">
                …
              </span>
            )}
            <button
              onClick={() => onPageChange(page)}
              className={`w-10 h-10 flex items-center justify-center rounded border transition-colors ${
                page === currentPage
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-outline-variant text-on-surface hover:bg-surface-container'
              }`}
            >
              {page}
            </button>
          </React.Fragment>
        ))}

        {/* Next */}
        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="w-10 h-10 flex items-center justify-center rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container disabled:opacity-50 transition-colors"
        >
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    </div>
  );
}
