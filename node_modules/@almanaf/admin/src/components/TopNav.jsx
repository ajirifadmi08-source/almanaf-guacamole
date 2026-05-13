import React from 'react';

const PROFILE_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAqpVva7ccsUtw7IBcXB2ajj1_kvOBMJU1gUFxqcyh_YozTcsZ3_l7x9w_K8CDADf7hN_edZbSRFjMkCi6HKuQTIT8lHVatBpj9IcHIcjWDEiFrXui3dTIFyqLhhPCEYl8zlO8yiQmaGW7uRJ0Rnpp1-hgGMyqi3lyasqDlbLpmR0lGqovKmiTihXjk1nzoVYlExSfNTLy8XtMsDIxRaJy7xcJso-zgki9tIDHZVIphEXJ0Je_tUSmqEgilr3VzsK1BG62kw_zE460';

export default function TopNav() {
  return (
    <header className="bg-surface dark:bg-surface-dim font-title-md text-title-md sticky top-0 z-40 border-b border-outline-variant dark:border-outline flex justify-between items-center h-16 px-gutter">
      <div className="flex items-center gap-lg">
        {/* Mobile Brand */}
        <h2 className="font-title-lg text-title-lg font-black text-primary dark:text-primary-fixed-dim md:hidden">
          AlManaf
        </h2>
        {/* Search */}
        <div className="relative hidden sm:flex items-center">
          <span className="material-symbols-outlined absolute left-3 text-outline">
            search
          </span>
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-full text-body-md focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary w-64 transition-all"
          />
        </div>
      </div>

      {/* Center Tabs */}
      <nav className="hidden md:flex items-center gap-lg h-full">
        <a
          href="#"
          className="text-primary border-b-2 border-primary pb-1 h-full flex items-center active:opacity-80 hover:bg-surface-container-high transition-colors px-2"
        >
          Overview
        </a>
        <a
          href="#"
          className="text-on-surface-variant hover:text-primary h-full flex items-center active:opacity-80 hover:bg-surface-container-high transition-colors px-2"
        >
          Updates
        </a>
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-md">
        <button className="hidden lg:flex items-center gap-2 text-primary hover:bg-surface-container-high px-4 py-2 rounded-full border border-outline-variant transition-colors text-body-md">
          Reset Data
        </button>
        <div className="flex items-center gap-xs">
          <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full transition-colors active:opacity-80">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-full transition-colors active:opacity-80">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
        <img
          alt="User profile"
          className="w-8 h-8 rounded-full border border-outline-variant object-cover cursor-pointer"
          src={PROFILE_IMG}
        />
      </div>
    </header>
  );
}
