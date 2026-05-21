import { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../layouts/DashboardLayout';
import { Upload, CheckCircle, AlertCircle, X } from 'lucide-react';

export default function RequestForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    budget_tier: '',
    urgency_level: 'Medium',
    vendor_ids: [],
    justification: '',
    attachment: null,
  });

  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState(null);

  const categories = [
    'IT & Software',
    'Office Supplies',
    'Equipment',
    'Services',
    'Facilities',
    'Other',
  ];

  const budgetTiers = [
    { value: 'under_10k', label: '< ₹10,000' },
    { value: '10k_50k', label: '₹10,000 - ₹50,000' },
    { value: '50k_200k', label: '₹50,000 - ₹200,000' },
    { value: 'over_200k', label: '> ₹200,000' },
  ];

  const urgencyLevels = ['Low', 'Medium', 'High'];

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://127.0.0.1:8000/vendors');
      setVendors(res.data);
    } catch (err) {
      console.error('Error fetching vendors:', err);
      setNotification({
        type: 'error',
        message: 'Failed to load vendors. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Request title is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.category) {
      newErrors.category = 'Category is required';
    }
    if (!formData.budget_tier) {
      newErrors.budget_tier = 'Budget tier is required';
    }
    if (formData.vendor_ids.length === 0) {
      newErrors.vendor_ids = 'Select at least one vendor';
    }
    if (!formData.justification.trim()) {
      newErrors.justification = 'Justification is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleVendorToggle = (vendorId) => {
    setFormData((prev) => ({
      ...prev,
      vendor_ids: prev.vendor_ids.includes(vendorId)
        ? prev.vendor_ids.filter((id) => id !== vendorId)
        : [...prev.vendor_ids, vendorId],
    }));
    // Clear error for vendor_ids when user selects a vendor
    if (errors.vendor_ids) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.vendor_ids;
        return newErrors;
      });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setFormData((prev) => ({
      ...prev,
      attachment: file || null,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setNotification({
        type: 'error',
        message: 'Please fix all errors before submitting.',
      });
      return;
    }

    setSubmitting(true);

    try {
      const submitData = new FormData();
      submitData.append('title', formData.title);
      submitData.append('description', formData.description);
      submitData.append('category', formData.category);
      submitData.append('budget_tier', formData.budget_tier);
      submitData.append('urgency_level', formData.urgency_level);
      submitData.append('justification', formData.justification);
      submitData.append('vendor_ids', JSON.stringify(formData.vendor_ids));

      if (formData.attachment) {
        submitData.append('attachment', formData.attachment);
      }

      await axios.post('http://127.0.0.1:8000/purchase-requests', submitData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setNotification({
        type: 'success',
        message: 'Purchase request submitted successfully!',
      });

      // Reset form
      setFormData({
        title: '',
        description: '',
        category: '',
        budget_tier: '',
        urgency_level: 'Medium',
        vendor_ids: [],
        justification: '',
        attachment: null,
      });

      // Clear file input
      const fileInput = document.getElementById('attachment-input');
      if (fileInput) {
        fileInput.value = '';
      }

      // Hide notification after 5 seconds
      setTimeout(() => {
        setNotification(null);
      }, 5000);
    } catch (err) {
      console.error('Error submitting request:', err);
      setNotification({
        type: 'error',
        message: err.response?.data?.message || 'Failed to submit purchase request. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Create Purchase Request
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Submit a new purchase request with vendor quotes
          </p>
        </div>

        {/* Notification */}
        {notification && (
          <div
            className={`flex items-start gap-3 p-4 rounded-lg border ${
              notification.type === 'success'
                ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
            }`}
          >
            {notification.type === 'success' ? (
              <CheckCircle
                className={`flex-shrink-0 ${
                  notification.type === 'success'
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
                size={20}
              />
            ) : (
              <AlertCircle
                className={
                  notification.type === 'success'
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }
                size={20}
              />
            )}
            <div className="flex-1">
              <p
                className={`text-sm font-medium ${
                  notification.type === 'success'
                    ? 'text-green-800 dark:text-green-200'
                    : 'text-red-800 dark:text-red-200'
                }`}
              >
                {notification.message}
              </p>
            </div>
            <button
              onClick={() => setNotification(null)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6">
            {/* Basic Information Section */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Basic Information
              </h2>

              <div className="space-y-4">
                {/* Request Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Request Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Office Supplies Q1 2024"
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.title
                        ? 'border-red-500 dark:border-red-500'
                        : 'border-gray-300 dark:border-slate-600'
                    }`}
                  />
                  {errors.title && (
                    <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                      {errors.title}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Provide detailed description of the purchase request"
                    rows="4"
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.description
                        ? 'border-red-500 dark:border-red-500'
                        : 'border-gray-300 dark:border-slate-600'
                    }`}
                  />
                  {errors.description && (
                    <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Category and Budget Section */}
            <div className="mb-8 pb-8 border-b border-gray-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Category & Budget
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.category
                        ? 'border-red-500 dark:border-red-500'
                        : 'border-gray-300 dark:border-slate-600'
                    }`}
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                      {errors.category}
                    </p>
                  )}
                </div>

                {/* Budget Tier */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Budget Tier <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="budget_tier"
                    value={formData.budget_tier}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.budget_tier
                        ? 'border-red-500 dark:border-red-500'
                        : 'border-gray-300 dark:border-slate-600'
                    }`}
                  >
                    <option value="">Select budget tier</option>
                    {budgetTiers.map((tier) => (
                      <option key={tier.value} value={tier.value}>
                        {tier.label}
                      </option>
                    ))}
                  </select>
                  {errors.budget_tier && (
                    <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                      {errors.budget_tier}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Urgency and Vendors Section */}
            <div className="mb-8 pb-8 border-b border-gray-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Urgency & Vendors
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* Urgency Level */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Urgency Level
                  </label>
                  <select
                    name="urgency_level"
                    value={formData.urgency_level}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {urgencyLevels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Vendor Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Select Vendors <span className="text-red-500">*</span>
                </label>
                {loading ? (
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Loading vendors...</p>
                ) : vendors.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-sm">No vendors available</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {vendors.map((vendor) => (
                      <label
                        key={vendor.id}
                        className="flex items-start gap-3 p-3 border border-gray-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={formData.vendor_ids.includes(vendor.id)}
                          onChange={() => handleVendorToggle(vendor.id)}
                          className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {vendor.company_name}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                            Rating: ⭐ {vendor.rating}/10
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
                {errors.vendor_ids && (
                  <p className="text-red-600 dark:text-red-400 text-sm mt-2">
                    {errors.vendor_ids}
                  </p>
                )}
              </div>
            </div>

            {/* Justification and Attachment Section */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Additional Information
              </h2>

              <div className="space-y-4">
                {/* Justification */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Business Justification <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="justification"
                    value={formData.justification}
                    onChange={handleInputChange}
                    placeholder="Explain the business need and why this purchase is necessary"
                    rows="4"
                    className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.justification
                        ? 'border-red-500 dark:border-red-500'
                        : 'border-gray-300 dark:border-slate-600'
                    }`}
                  />
                  {errors.justification && (
                    <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                      {errors.justification}
                    </p>
                  )}
                </div>

                {/* File Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Attachment (Optional)
                  </label>
                  <div className="relative">
                    <input
                      id="attachment-input"
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.png"
                    />
                    <label
                      htmlFor="attachment-input"
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors"
                    >
                      <Upload size={18} />
                      <span className="text-sm font-medium">
                        {formData.attachment ? formData.attachment.name : 'Choose file'}
                      </span>
                    </label>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    Supported formats: PDF, Word, Excel, PowerPoint, Images (Max 10MB)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => {
                setFormData({
                  title: '',
                  description: '',
                  category: '',
                  budget_tier: '',
                  urgency_level: 'Medium',
                  vendor_ids: [],
                  justification: '',
                  attachment: null,
                });
                setErrors({});
                const fileInput = document.getElementById('attachment-input');
                if (fileInput) fileInput.value = '';
              }}
              className="px-6 py-2 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              Clear Form
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Request'
              )}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
