import { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/cards/StatCard';
import {
  VendorPerformanceChart,
  SpendByCategoryChart,
  StatusPipelineChart,
  ComplianceChart,
} from '../components/charts';
import { formatCurrency, formatPercentage } from '../utils/formatters';
import { TrendingUp, PieChart, BarChart3 } from 'lucide-react';

export default function Reports() {
  const [reportData, setReportData] = useState({
    totalSpend: 0,
    totalRequests: 0,
    approvalRate: 0,
    vendorCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      // Placeholder - would fetch from backend
      setReportData({
        totalSpend: 5250000,
        totalRequests: 145,
        approvalRate: 87.5,
        vendorCount: 34,
      });
    } catch (err) {
      console.error('Error fetching report data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Reports & Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Procurement performance and compliance metrics
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Spend"
          value={formatCurrency(reportData.totalSpend)}
          subtitle="Year-to-date"
          borderColor="#3b82f6"
          icon={<TrendingUp size={20} />}
        />
        <StatCard
          title="Purchase Requests"
          value={reportData.totalRequests}
          subtitle="Processed"
          borderColor="#10b981"
        />
        <StatCard
          title="Approval Rate"
          value={formatPercentage(reportData.approvalRate)}
          subtitle="Overall compliance"
          borderColor="#f59e0b"
        />
        <StatCard
          title="Active Vendors"
          value={reportData.vendorCount}
          subtitle="In portfolio"
          borderColor="#8b5cf6"
        />
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Charts Section */}
        <VendorPerformanceChart isDark={true} />
        <SpendByCategoryChart isDark={true} />
        <StatusPipelineChart isDark={true} />
        <ComplianceChart isDark={true} />
      </div>

      {/* Summary Table */}
      <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Top Vendors by Spend
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-700">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                  Vendor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                  Total Spend
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                  Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                  On-Time Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'TechSupply Inc', spend: 1200000, orders: 45, rate: 95 },
                { name: 'Global Services Ltd', spend: 950000, orders: 32, rate: 88 },
                { name: 'Office Depot', spend: 650000, orders: 78, rate: 92 },
                { name: 'Industrial Co', spend: 580000, orders: 28, rate: 85 },
              ].map((vendor, idx) => (
                <tr key={idx} className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                    {vendor.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {formatCurrency(vendor.spend)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {vendor.orders}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <span className="text-green-600 dark:text-green-400">
                      {vendor.rate}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
