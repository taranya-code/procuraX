import React from 'react';

export default function StatCard({ 
  title, 
  value, 
  subtitle,
  borderColor = '#3b82f6',
  icon,
  trend,
  trendColor = 'text-gray-600'
}) {
  return (
    <div 
      className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-shadow"
      style={{ borderLeftWidth: '4px', borderLeftColor: borderColor }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="text-xs font-bold uppercase letter-spacing tracking-wider text-gray-500 dark:text-gray-400 mb-2">
            {title}
          </div>
          <div className="text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">
            {value || '—'}
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            {subtitle}
          </div>
        </div>
        {icon && (
          <div className="flex-shrink-0 ml-2 text-2xl opacity-60">
            {icon}
          </div>
        )}
      </div>

      {/* Trend indicator */}
      {trend && (
        <div className={`text-xs font-medium ${trendColor}`}>
          {trend}
        </div>
      )}
    </div>
  );
}
