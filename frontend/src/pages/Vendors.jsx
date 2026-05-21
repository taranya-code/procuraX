import { useEffect, useState } from "react"
import axios from "axios"
import DashboardLayout from "../layouts/DashboardLayout"
import StatCard from "../components/cards/StatCard"
import StatusBadge from "../components/badges/StatusBadge"
import { formatCurrency } from "../utils/formatters"
import { Users, TrendingUp } from "lucide-react"

function Vendors() {

  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  const [formData, setFormData] = useState({
    company_name: "",
    price: "",
    delivery_days: "",
    rating: ""
  })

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const addVendor = async () => {
    if (!formData.company_name || !formData.price || !formData.rating) {
      alert("Please fill all required fields")
      return
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/vendors",
        formData
      )
      fetchVendors()
      setFormData({
        company_name: "",
        price: "",
        delivery_days: "",
        rating: ""
      })
    } catch (err) {
      console.error("Error adding vendor:", err)
      alert("Failed to add vendor")
    }
  }

  // Filter vendors based on search
  const filteredVendors = vendors.filter(v =>
    v.company_name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate metrics
  const avgRating = vendors.length > 0
    ? (vendors.reduce((sum, v) => sum + (v.rating || 0), 0) / vendors.length).toFixed(1)
    : 0
  const totalSpend = vendors.reduce((sum, v) => sum + (v.price || 0), 0)
  const totalVendors = vendors.length

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Vendor Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage and monitor vendor portfolio
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Vendors"
          value={totalVendors}
          subtitle="In portfolio"
          borderColor="#3b82f6"
          icon={<Users size={20} />}
        />
        <StatCard
          title="Average Rating"
          value={avgRating}
          subtitle="Out of 10"
          borderColor="#10b981"
        />
        <StatCard
          title="Total Spend"
          value={formatCurrency(totalSpend, 'INR')}
          subtitle="Cumulative"
          borderColor="#f59e0b"
          icon={<TrendingUp size={20} />}
        />
      </div>

      {/* Add Vendor Form */}
      <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Add New Vendor
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          <input
            type="text"
            name="company_name"
            placeholder="Company Name *"
            value={formData.company_name}
            onChange={handleChange}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            name="price"
            placeholder="Price *"
            value={formData.price}
            onChange={handleChange}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            name="delivery_days"
            placeholder="Delivery Days"
            value={formData.delivery_days}
            onChange={handleChange}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating (1-10) *"
            min="1"
            max="10"
            value={formData.rating}
            onChange={handleChange}
            className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={addVendor}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            Add Vendor
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search vendors..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Vendors Grid */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">Loading vendors...</p>
        </div>
      ) : filteredVendors.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-slate-800 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">
            {vendors.length === 0 ? "No vendors added yet" : "No vendors match your search"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.map((vendor) => (
            <div
              key={vendor.id}
              className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {vendor.company_name}
                </h3>
                <StatusBadge status={vendor.status || 'active'} />
              </div>

              <div className="space-y-3 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Price</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(vendor.price, 'INR')}
                  </span>
                </div>

                {vendor.delivery_days && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Delivery</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {vendor.delivery_days} days
                    </span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Rating</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    ⭐ {vendor.rating}/10
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  ID: {vendor.id}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}

export default Vendors