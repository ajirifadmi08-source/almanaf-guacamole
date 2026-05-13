import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const categories = [
  { label: 'Herbal', value: 65, color: '#00261a' },
  { label: 'Kosmetik', value: 25, color: '#795900' },
  { label: 'Lainnya', value: 10, color: '#e8e8e5' },
];

const chartData = {
  labels: categories.map((c) => c.label),
  datasets: [
    {
      data: categories.map((c) => c.value),
      backgroundColor: categories.map((c) => c.color),
      borderWidth: 0,
      cutout: '65%',
      borderRadius: 4,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#1a1c1b',
      titleFont: { family: 'Inter', size: 12 },
      bodyFont: { family: 'Inter', size: 12 },
      padding: 12,
      cornerRadius: 8,
      callbacks: {
        label: (ctx) => `${ctx.label}: ${ctx.parsed}%`,
      },
    },
  },
};

export default function CategoryPie() {
  return (
    <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-md lg:p-lg shadow-sm flex flex-col">
      <h3 className="font-title-lg text-title-lg text-on-surface mb-lg">Distribusi Kategori</h3>

      <div className="flex-1 w-full min-h-[300px] flex flex-col items-center justify-center gap-lg">
        {/* Doughnut Chart */}
        <div className="w-48 h-48 relative">
          <Doughnut data={chartData} options={chartOptions} />
        </div>

        {/* Legend */}
        <div className="w-full space-y-sm">
          {categories.map((cat) => (
            <div key={cat.label} className="flex items-center justify-between">
              <div className="flex items-center gap-xs">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="font-body-md text-body-md text-on-surface-variant">
                  {cat.label}
                </span>
              </div>
              <span className="font-label-md text-label-md font-bold text-on-surface">
                {cat.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
