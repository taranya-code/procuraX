import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ComplianceChart({ isDark = false }) {
  const compliancePercentage = 94.5;
  const nonCompliancePercentage = 100 - compliancePercentage;

  const data = {
    labels: ['Compliant', 'Non-Compliant'],
    datasets: [
      {
        data: [compliancePercentage, nonCompliancePercentage],
        backgroundColor: [
          '#10b981',
          '#e5e7eb',
        ],
        borderColor: isDark ? '#1f2937' : '#fff',
        borderWidth: 4,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          color: isDark ? '#d1d5db' : '#374151',
          usePointStyle: true,
          padding: 16,
          font: {
            size: 12,
            weight: '500',
          },
        },
      },
      tooltip: {
        backgroundColor: isDark ? '#1f2937' : '#fff',
        titleColor: isDark ? '#fff' : '#000',
        bodyColor: isDark ? '#d1d5db' : '#374151',
        borderColor: isDark ? '#374151' : '#e5e7eb',
        borderWidth: 1,
        padding: 12,
        titleFont: { size: 13, weight: 'bold' },
        bodyFont: { size: 12 },
        cornerRadius: 8,
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.parsed}%`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Compliance Score
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Overall procurement compliance
      </p>
      <div className="flex flex-col items-center">
        <div className="w-48 h-48 mb-4">
          <Doughnut data={data} options={options} />
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
            {compliancePercentage}%
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Of all procurement requests are compliant with policies
          </p>
        </div>
      </div>
    </div>
  );
}
