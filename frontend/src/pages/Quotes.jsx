import { useEffect, useState } from "react"
import axios from "axios"
import DashboardLayout from "../layouts/DashboardLayout"
import StatusBadge from "../components/badges/StatusBadge"
import { formatCurrency, formatPercentage } from "../utils/formatters"
import { TrendingUp, Award } from "lucide-react"

function Quotes() {

  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchVendors()
  }, [])

  const fetchVendors = async () => {
    setLoading(true)
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/vendors"
      )
      setVendors(res.data)
    } catch (err) {
      console.error("Error fetching vendors:", err)
    } finally {
      setLoading(false)
    }
  }

  // AI SCORE CALCULATION
  const calculateScore = (vendor) => {
    const priceScore = Math.max(0, 10000 - vendor.price)
    const deliveryScore = Math.max(0, 100 - (vendor.delivery_days * 10))
    const ratingScore = (vendor.rating || 0) * 20

    return Math.round(
      priceScore +
      deliveryScore +
      ratingScore
    )
  }

  // SORTED VENDORS
  const rankedVendors = [...vendors].sort(
    (a, b) =>
      calculateScore(b) -
      calculateScore(a)
  )

  const bestVendor = rankedVendors[0]
  const maxScore = bestVendor ? calculateScore(bestVendor) : 0

  const getScorePercentage = (score) => {
    if (maxScore === 0) return 0
    return Math.round((score / (maxScore * 1.1)) * 100)
  }

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Quote Comparison & AI Analysis
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          AI-powered procurement decision engine
        </p>
      </div>

      {/* AI RECOMMENDATION BANNER */}
      {bestVendor && (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg p-8 mb-8 shadow-lg">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Award size={24} />
                <h2 className="text-2xl font-bold">
                  AI Recommended Vendor
                </h2>
              </div>
              <p className="text-xl font-semibold mb-1">
                {bestVendor.company_name}
              </p>
              <p className="text-blue-100 mb-4">
                AI Confidence Score: {getScorePercentage(maxScore)}%
              </p>
              <div className="space-y-1 text-sm">
                <p className="flex items-center gap-2">
                  <span className="text-lg">✓</span> Price: {formatCurrency(bestVendor.price, 'INR')}
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-lg">✓</span> Delivery: {bestVendor.delivery_days} days
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-lg">✓</span> Rating: ⭐ {bestVendor.rating}/10
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-5xl font-bold text-blue-100 mb-2">
                {calculateScore(bestVendor)}
              </div>
              <div className="text-sm text-blue-200">AI Score</div>
            </div>
          </div>
        </div>
      )}

      {/* QUOTE COMPARISON TABLE */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">Loading quotes...</p>
        </div>
      ) : rankedVendors.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-slate-800 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">No vendors available for comparison</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 mb-8">
          {/* Desktop Table View */}
          <div className="hidden md:block bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-700">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                    Vendor
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                    Price
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                    Delivery
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                    Rating
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                    AI Score
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 dark:text-gray-300 uppercase">
                    Rank
                  </th>
                </tr>
              </thead>
              <tbody>
                {rankedVendors.map((vendor, index) => (
                  <tr 
                    key={vendor.id}
                    className={`border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 ${
                      index === 0 ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {vendor.company_name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-gray-900 dark:text-white font-medium">
                      {formatCurrency(vendor.price, 'INR')}
                    </td>
                    <td className="px-6 py-4 text-right text-gray-600 dark:text-gray-400">
                      {vendor.delivery_days} days
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        ⭐ {vendor.rating}/10
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="text-right">
                        <div className="font-bold text-blue-600 dark:text-blue-400">
                          {calculateScore(vendor)}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {getScorePercentage(calculateScore(vendor))}%
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {index === 0 ? (
                        <StatusBadge status="APPROVED" label="1st Choice" />
                      ) : (
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          #{index + 1}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {rankedVendors.map((vendor, index) => (
              <div
                key={vendor.id}
                className={`border rounded-lg p-4 ${
                  index === 0
                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700 ring-2 ring-blue-500'
                    : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {vendor.company_name}
                  </h3>
                  {index === 0 && (
                    <StatusBadge status="APPROVED" label="Recommended" />
                  )}
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Price</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {formatCurrency(vendor.price, 'INR')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Delivery</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {vendor.delivery_days} days
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Rating</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ⭐ {vendor.rating}/10
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-slate-700">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                      AI Score
                    </span>
                    <div className="text-right">
                      <div className="font-bold text-blue-600 dark:text-blue-400">
                        {calculateScore(vendor)}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {getScorePercentage(calculateScore(vendor))}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Score Explanation */}
      <div className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
          How AI Score is Calculated
        </h3>
        <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
          <p>• <strong>Price Factor:</strong> Lower prices score higher (10000 - vendor price)</p>
          <p>• <strong>Delivery Factor:</strong> Faster delivery scores higher (100 - delivery_days × 10)</p>
          <p>• <strong>Rating Factor:</strong> Higher ratings score higher (rating × 20)</p>
          <p className="mt-3 pt-3 border-t border-gray-300 dark:border-slate-600">
            The AI recommendation combines all factors to identify the best value vendor for your procurement needs.
          </p>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Quotes