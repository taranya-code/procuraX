import React from 'react';

export default function AlertCard({ 
  title, 
  description, 
  count,
  icon = '⏰',
  type = 'warning'
}) {
  const typeStyles = {
    warning: 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800',
    error: 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800',
    info: 'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800',
    success: 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800',
  };

  const textStyles = {
    warning: 'text-yellow-900 dark:text-yellow-200 text-yellow-700 dark:text-yellow-300',
    error: 'text-red-900 dark:text-red-200 text-red-700 dark:text-red-300',
    info: 'text-blue-900 dark:text-blue-200 text-blue-700 dark:text-blue-300',
    success: 'text-green-900 dark:text-green-200 text-green-700 dark:text-green-300',
  };

  const countStyles = {
    warning: 'text-yellow-900 dark:text-yellow-100',
    error: 'text-red-900 dark:text-red-100',
    info: 'text-blue-900 dark:text-blue-100',
    success: 'text-green-900 dark:text-green-100',
  };

  return (
    <div className={`${typeStyles[type]} border rounded-lg p-4 flex items-start gap-3`}>
      <div className="text-2xl flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <div className={`text-xl font-bold ${countStyles[type]}`}>
          {count}
        </div>
        <div className={`text-sm font-semibold ${textStyles[type]}`}>
          {title}
        </div>
        {description && (
          <div className={`text-xs ${textStyles[type].split(' ')[1]}`}>
            {description}
          </div>
        )}
      </div>
    </div>
  );
}
