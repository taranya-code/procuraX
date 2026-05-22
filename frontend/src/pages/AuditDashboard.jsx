import { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/cards/StatCard";
import { formatDateTime } from "../utils/formatters";
import { CheckCircle, AlertCircle, Clock } from "lucide-react";

export default function AuditDashboard() {

  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterAction, setFilterAction] = useState("all");

  useEffect(() => {
    fetchAuditLogs();
  }, []);

  const fetchAuditLogs = async () => {
    setLoading(true);
    try {
      const res = await axios
        .get("http://127.0.0.1:8000/audit")
      setLogs(res.data || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching audit logs:", err);
      setError("Failed to load audit logs");
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter logs based on action type
  const filteredLogs = filterAction === "all"
    ? logs
    : logs.filter(log => log.action?.toLowerCase().includes(filterAction.toLowerCase()));

  // Calculate metrics
  const totalActions = logs.length;
  const uniqueUsers = new Set(logs.map(log => log.user)).size;
  const recentActions = logs.slice(0, 10).length;

  // Get unique action types for filter
  const actionTypes = ["all", ...new Set(logs.map(log => log.action?.split(" ")[0]))];

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Audit Logs & Compliance
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          System activity and compliance tracking
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Actions"
          value={totalActions}
          subtitle="Logged activities"
          borderColor="#3b82f6"
          icon={<CheckCircle size={20} />}
        />
        <StatCard
          title="Active Users"
          value={uniqueUsers}
          subtitle="Unique users"
          borderColor="#10b981"
        />
        <StatCard
          title="Recent Actions"
          value={recentActions}
          subtitle="Last 10 entries"
          borderColor="#f59e0b"
          icon={<Clock size={20} />}
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {actionTypes.slice(0, 5).map(action => (
          <button
            key={action}
            onClick={() => setFilterAction(action)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
              filterAction === action
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
            }`}
          >
            {action === "all" ? "All Actions" : action}
          </button>
        ))}
      </div>

      {/* Audit Logs List */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">Loading audit logs...</p>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      ) : filteredLogs.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-slate-800 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">
            {logs.length === 0 ? "No audit logs available" : "No matching logs"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLogs.map((log, index) => (
            <div
              key={log.id || index}
              className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {log.action || "System Action"}
                    </h3>
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded font-medium">
                      {log.status || "INFO"}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400">
                    {log.user && (
                      <div>
                        <span className="font-medium">User:</span> {log.user}
                      </div>
                    )}
                    {log.timestamp && (
                      <div>
                        <span className="font-medium">Time:</span> {formatDateTime(log.timestamp)}
                      </div>
                    )}
                    {log.resource && (
                      <div>
                        <span className="font-medium">Resource:</span> {log.resource}
                      </div>
                    )}
                    {log.details && (
                      <div>
                        <span className="font-medium">Details:</span> {log.details}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex-shrink-0 ml-4">
                  {log.status === "SUCCESS" || log.status === "APPROVED" ? (
                    <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
                  ) : log.status === "ERROR" || log.status === "REJECTED" ? (
                    <AlertCircle size={20} className="text-red-600 dark:text-red-400" />
                  ) : (
                    <Clock size={20} className="text-yellow-600 dark:text-yellow-400" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Compliance Summary */}
      {logs.length > 0 && (
        <div className="mt-8 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Audit Summary
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Total Entries</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{logs.length}</p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Successful Actions</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {logs.filter(l => l.status === "SUCCESS" || l.status === "APPROVED").length}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Failed Actions</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {logs.filter(l => l.status === "ERROR" || l.status === "REJECTED").length}
              </p>
            </div>
            <div>
              <p className="text-gray-600 dark:text-gray-400">Success Rate</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {logs.length > 0 ? Math.round((logs.filter(l => l.status === "SUCCESS" || l.status === "APPROVED").length / logs.length) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}