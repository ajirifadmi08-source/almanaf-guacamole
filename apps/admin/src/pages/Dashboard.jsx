import React from 'react';
import StatCard from '../components/StatCard';
import SalesChart from '../components/SalesChart';
import CategoryPie from '../components/CategoryPie';
import StockTable from '../components/StockTable';

const stats = [
  {
    label: 'Total Penjualan',
    value: 'Rp 125.400.000',
    icon: 'payments',
    trendIcon: 'trending_up',
    trendText: '+12.5% vs bulan lalu',
    trendColor: 'text-surface-tint',
  },
  {
    label: 'Total Order',
    value: '1,248',
    icon: 'shopping_cart_checkout',
    trendIcon: 'trending_up',
    trendText: '+5.2% vs bulan lalu',
    trendColor: 'text-surface-tint',
  },
  {
    label: 'Jumlah Reseller',
    value: '342',
    icon: 'groups',
    trendIcon: 'add_circle',
    trendText: '+12 reseller baru',
    trendColor: 'text-surface-tint',
  },
  {
    label: 'Jumlah Produk',
    value: '85',
    icon: 'inventory',
    trendIcon: 'info',
    trendText: 'Diperbarui hari ini',
    trendColor: 'text-outline',
  },
];

export default function Dashboard() {
  return (
    <main className="flex-1 p-md md:p-lg lg:p-xl overflow-y-auto max-w-[1440px] mx-auto w-full">
      {/* Page Header */}
      <div className="mb-lg animate-fade-in-up">
        <h2 className="font-headline-lg text-headline-lg text-on-surface">Dashboard Overview</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-sm">
          Welcome back, Admin. Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid (Bento Style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md md:gap-lg mb-xl stagger-children">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-md md:gap-lg mb-xl animate-fade-in-up">
        <SalesChart />
        <CategoryPie />
      </div>

      {/* Alerts Section: Stok Menipis */}
      <div className="animate-fade-in-up">
        <StockTable />
      </div>
    </main>
  );
}
