import { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/cards/StatCard';
import StatusBadge from '../components/badges/StatusBadge';
import { formatCurrency, formatDate, formatStatusLabel } from '../utils/formatters';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

export default function Approvals() {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('pending');

  useEffect(() => {
    fetchApprovals();
  }, []);

  const fetchApprovals = async () => {
    setLoading(true);
    try {
      // This would be replaced with actual API endpoint
      // const response = await axios.get('http://127.0.0.1:8000/approvals');
      // setApprovals(response.data);
      setApprovals([]); // Placeholder
      setError(null);
    } catch (err) {
      console.error('Error fetching approvals:', err);
      setError('Failed to load approvals');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      // await axios.post(`http://127.0.0.1:8000/approvals/${id}/approve`);
      // fetchApprovals();
      alert('Approval recorded');
    } catch (err) {
      console.error('Error approving:', err);
      alert('Failed to approve');
    }
  };

  const handleReject = async (id) => {
    try {
      // await axios.post(`http://127.0.0.1:8000/approvals/${id}/reject`);
      // fetchApprovals();
      alert('Rejection recorded');
    } catch (err) {
      console.error('Error rejecting:', err);
      alert('Failed to reject');
    }
  };

  const pendingCount = approvals.filter(a => a.status === 'PENDING').length;
  const approvedCount = approvals.filter(a => a.status === 'APPROVED').length;
  const rejectedCount = approvals.filter(a => a.status === 'REJECTED').length;

  const filteredApprovals = approvals.filter(a =>
    filter === 'all' || a.status?.toLowerCase() === filter.toLowerCase()
  );

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Approval Workflow
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Review and approve purchase requests
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Pending"
          value={pendingCount}
          subtitle="Awaiting your review"
          borderColor="#f59e0b"
          icon={<Clock size={20} />}
        />
        <StatCard
          title="Approved"
          value={approvedCount}
          subtitle="Total approved"
          borderColor="#10b981"
          icon={<CheckCircle size={20} />}
        />
        <StatCard
          title="Rejected"
          value={rejectedCount}
          subtitle="Total rejected"
          borderColor="#ef4444"
          icon={<XCircle size={20} />}
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6">
        {['pending', 'approved', 'rejected', 'all'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
            }`}
          >
            {formatStatusLabel(status)}
          </button>
        ))}
      </div>

      {/* Approvals List */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">Loading approvals...</p>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      ) : filteredApprovals.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-slate-800 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">
            {pendingCount === 0 ? 'No approvals waiting' : 'No matching approvals'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredApprovals.map(approval => (
            <div
              key={approval.id}
              className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {approval.title || 'Purchase Request'}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                    {approval.amount && (
                      <span><strong>Amount:</strong> {formatCurrency(approval.amount)}</span>
                    )}
                    {approval.department && (
                      <span><strong>Department:</strong> {approval.department}</span>
                    )}
                    {approval.requestedBy && (
                      <span><strong>Requested By:</strong> {approval.requestedBy}</span>
                    )}
                    {approval.date && (
                      <span><strong>Date:</strong> {formatDate(approval.date)}</span>
                    )}
                  </div>
                </div>
                <StatusBadge status={approval.status} />
              </div>

              {approval.description && (
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                  {approval.description}
                </p>
              )}

              {approval.status === 'PENDING' && (
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => handleApprove(approval.id)}
                    className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                  >
                    ✓ Approve
                  </button>
                  <button
                    onClick={() => handleReject(approval.id)}
                    className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                  >
                    ✕ Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
