import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/cards/StatCard";
import AlertCard from "../components/cards/AlertCard";
import StatusBadge from "../components/badges/StatusBadge";
import {
  VendorPerformanceChart,
  ComplianceChart,
} from "../components/charts";
import { formatCurrency, formatPercentage } from "../utils/formatters";
import { TrendingUp, AlertCircle, CheckCircle, Users } from "lucide-react";

export default function Dashboard() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [form, setForm] = useState({
    company_name: "",
    price: "",
    rating: "",
    delivery_days: ""
  });

  // -------------------------
  // FETCH VENDORS
  // -------------------------
  const fetchVendors = () => {
    setLoading(true);
    axios
      .get("http://127.0.0.1:8000/vendors")
      .then((res) => {
        setVendors(res.data);
        setError(null);
      })
      .catch((err) => {
        console.error("Error fetching vendors:", err);
        setError("Failed to load vendors");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  // -------------------------
  // AI ANALYSIS
  // -------------------------
  const analyzeVendor = (vendor) => {
    alert(`
AI Vendor Analysis

Vendor: ${vendor.company_name}

AI Score: ${vendor.ai_score}

Risk Level: ${vendor.risk}

Recommendation: ${vendor.recommendation}
    `);
  };

  // -------------------------
  // ADD VENDOR
  // -------------------------
  const addVendor = () => {
    if (!form.company_name || !form.price || !form.rating) {
      alert("Please fill all required fields");
      return;
    }

    axios
      .post("http://127.0.0.1:8000/vendors", {
        company_name: form.company_name,
        price: Number(form.price),
        rating: Number(form.rating),
        delivery_days: Number(form.delivery_days)
      })
      .then(() => {
        setForm({
          company_name: "",
          price: "",
          rating: "",
          delivery_days: ""
        });
        fetchVendors();
      })
      .catch((err) => {
        console.error("Error adding vendor:", err);
        alert("Failed to add vendor");
      });
  };

  // -------------------------
  // BEST VENDOR ENGINE
  // -------------------------
  const bestVendor = vendors.reduce((best, current) => {
    if (!best) return current;
    return current.ai_score > best.ai_score ? current : best;
  }, null);

  // -------------------------
  // CALCULATE METRICS
  // -------------------------
  const totalVendors = vendors.length;
  const avgRating = vendors.length > 0 
    ? (vendors.reduce((sum, v) => sum + (v.rating || 0), 0) / vendors.length).toFixed(1)
    : 0;
  const totalSpend = vendors.reduce((sum, v) => sum + (v.price || 0), 0, 0);
  const highRiskVendors = vendors.filter(v => v.risk?.toLowerCase() === 'high').length;

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Enterprise Procurement Overview
        </p>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Vendors"
          value={totalVendors}
          subtitle="Active vendors"
          borderColor="#3b82f6"
          icon={<Users size={20} />}
        />
        <StatCard
          title="Average Rating"
          value={avgRating}
          subtitle="Out of 10"
          borderColor="#10b981"
          icon={<TrendingUp size={20} />}
        />
        <StatCard
          title="Total Spend"
          value={formatCurrency(totalSpend, 'INR')}
          subtitle="Estimated budget"
          borderColor="#f59e0b"
        />
        <StatCard
          title="High Risk"
          value={highRiskVendors}
          subtitle="Vendors requiring review"
          borderColor={highRiskVendors > 0 ? "#ef4444" : "#94a3b8"}
          icon={highRiskVendors > 0 ? <AlertCircle size={20} /> : <CheckCircle size={20} />}
        />
      </div>

      {/* Alert Cards */}
      {highRiskVendors > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <AlertCard
            count={highRiskVendors}
            title="High Risk Vendors"
            description="Requiring immediate attention"
            icon="⚠️"
            type="error"
          />
        </div>
      )}

      {/* Best Vendor Highlight */}
      {bestVendor && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                🏆 Top Recommended Vendor
              </h3>
              <p className="text-xl font-bold text-green-700 dark:text-green-400 mb-1">
                {bestVendor.company_name}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                AI Score: <span className="font-semibold text-green-600">{bestVendor.ai_score}</span> | 
                Risk: <span className="font-semibold">{bestVendor.risk}</span>
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {bestVendor.recommendation}
              </p>
            </div>
            <StatusBadge status={bestVendor.risk} />
          </div>
        </div>
      )}

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <VendorPerformanceChart isDark={true} />
        <ComplianceChart isDark={true} />
      </div>

      {/* Add Vendor Form */}
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Add New Vendor
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          <input
            type="text"
            placeholder="Company Name *"
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.company_name}
            onChange={(e) => setForm({ ...form, company_name: e.target.value })}
          />

          <input
            type="number"
            placeholder="Price *"
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <input
            type="number"
            placeholder="Rating (1-10) *"
            min="1"
            max="10"
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
          />

          <input
            type="number"
            placeholder="Delivery Days"
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={form.delivery_days}
            onChange={(e) => setForm({ ...form, delivery_days: e.target.value })}
          />

          <button
            onClick={addVendor}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            Add Vendor
          </button>
        </div>
      </div>

      {/* Vendors Grid */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Vendor Portfolio ({totalVendors})
        </h2>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">Loading vendors...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </div>
        ) : vendors.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 dark:bg-slate-800 rounded-lg">
            <p className="text-gray-500 dark:text-gray-400">No vendors added yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.map((vendor) => (
              <div
                key={vendor.id}
                className={`bg-white dark:bg-slate-800 border rounded-lg p-6 shadow-sm hover:shadow-md transition-all ${
                  bestVendor?.id === vendor.id
                    ? "ring-2 ring-green-500 border-green-200 dark:border-green-800"
                    : "border-gray-200 dark:border-slate-700"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {vendor.company_name}
                  </h3>
                  <StatusBadge status={vendor.risk} />
                </div>

                <div className="space-y-2 mb-4 text-sm">
                  <p className="text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Price:</span> {formatCurrency(vendor.price, 'INR')}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Rating:</span> ⭐ {vendor.rating}/10
                  </p>
                  {vendor.delivery_days && (
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Delivery:</span> {vendor.delivery_days} days
                    </p>
                  )}
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 rounded p-3 mb-4 text-sm space-y-1">
                  <p className="text-gray-700 dark:text-gray-300">
                    <span className="font-medium">🤖 AI Score:</span> <span className="text-green-600 font-bold">{vendor.ai_score}</span>
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <span className="font-medium">💡 Recommendation:</span> {vendor.recommendation}
                  </p>
                </div>

                {bestVendor?.id === vendor.id && (
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-xs font-semibold py-2 px-3 rounded mb-3 text-center">
                    ✓ Recommended for Procurement
                  </div>
                )}

                <button
                  onClick={() => analyzeVendor(vendor)}
                  className="w-full px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-white rounded font-medium transition-colors"
                >
                  View Analysis
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}