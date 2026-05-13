import React from 'react';

export default function StatCard({ label, value, icon, trendIcon, trendText, trendColor = 'text-surface-tint' }) {
  return (
    <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-md flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
      {/* Background Icon */}
      <div className="absolute top-0 right-0 p-md opacity-10 group-hover:opacity-20 transition-opacity">
        <span className="material-symbols-outlined text-display">{icon}</span>
      </div>

      {/* Content */}
      <div>
        <p className="font-label-md text-label-md text-on-surface-variant mb-xs">{label}</p>
        <h3 className="font-headline-md text-headline-md text-on-surface">{value}</h3>
      </div>

      {/* Trend */}
      <div className={`mt-lg flex items-center gap-sm ${trendColor}`}>
        <span className="material-symbols-outlined text-title-md">{trendIcon}</span>
        <span className="font-label-md text-label-md">{trendText}</span>
      </div>
    </div>
  );
}
