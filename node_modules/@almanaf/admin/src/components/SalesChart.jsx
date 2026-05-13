import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const chartData = {
  labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  datasets: [
    {
      label: 'Penjualan (Rp)',
      data: [4500000, 7200000, 5800000, 9500000, 8200000, 11500000, 14200000],
      backgroundColor: [
        'rgba(0, 38, 26, 0.20)',
        'rgba(0, 38, 26, 0.30)',
        'rgba(0, 38, 26, 0.40)',
        'rgba(0, 38, 26, 0.50)',
        'rgba(0, 38, 26, 0.60)',
        'rgba(0, 38, 26, 0.70)',
        'rgba(0, 38, 26, 1.00)',
      ],
      borderRadius: 4,
      borderSkipped: false,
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
        label: (ctx) => 'Rp ' + ctx.parsed.y.toLocaleString('id-ID'),
      },
    },
  },
  scales: {
    x: {
      ticks: { color: '#717974', font: { family: 'Inter', size: 12 } },
      grid: { display: false },
    },
    y: {
      ticks: {
        color: '#717974',
        font: { family: 'Inter', size: 11 },
        callback: (v) => 'Rp ' + (v / 1000000).toFixed(0) + 'jt',
      },
      grid: { color: 'rgba(192, 200, 195, 0.3)' },
      border: { display: false },
    },
  },
};

export default function SalesChart() {
  const [period, setPeriod] = React.useState('7hari');

  return (
    <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-md lg:p-lg shadow-sm lg:col-span-2 flex flex-col">
      <div className="flex justify-between items-center mb-lg">
        <h3 className="font-title-lg text-title-lg text-on-surface">Tren Penjualan</h3>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="bg-surface border border-outline-variant rounded-md text-label-md font-label-md py-1 px-3 text-on-surface-variant focus:border-secondary focus:ring-1 focus:ring-secondary outline-none"
        >
          <option value="7hari">7 Hari Terakhir</option>
          <option value="30hari">30 Hari Terakhir</option>
          <option value="tahun">Tahun Ini</option>
        </select>
      </div>
      <div className="flex-1 w-full min-h-[300px] relative">
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}
