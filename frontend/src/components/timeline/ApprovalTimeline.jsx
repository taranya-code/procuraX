import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function ApprovalTimeline({ steps = [] }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-600 dark:text-green-400" size={24} />;
      case 'pending':
        return <Clock className="text-yellow-600 dark:text-yellow-400" size={24} />;
      case 'rejected':
        return <AlertCircle className="text-red-600 dark:text-red-400" size={24} />;
      default:
        return <Clock className="text-gray-400 dark:text-gray-500" size={24} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
      case 'rejected':
        return 'bg-red-100 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      default:
        return 'bg-gray-100 dark:bg-slate-700/50 border-gray-200 dark:border-slate-600';
    }
  };

  const getTextColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-800 dark:text-green-200';
      case 'pending':
        return 'text-yellow-800 dark:text-yellow-200';
      case 'rejected':
        return 'text-red-800 dark:text-red-200';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getLineColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500 dark:bg-green-600';
      case 'pending':
        return 'bg-yellow-400 dark:bg-yellow-500';
      case 'rejected':
        return 'bg-red-500 dark:bg-red-600';
      default:
        return 'bg-gray-300 dark:bg-slate-600';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  if (!steps || steps.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-8">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400">No approval history yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 p-8">
      <div className="space-y-8">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-6">
            {/* Left side: Icon and connecting line */}
            <div className="flex flex-col items-center">
              <div className="rounded-full p-2 bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-700 z-10">
                {getStatusIcon(step.status)}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-1 h-12 mt-2 ${getLineColor(step.status)}`}
                />
              )}
            </div>

            {/* Right side: Content */}
            <div className="flex-1 pt-1">
              <div className={`border rounded-lg p-4 ${getStatusColor(step.status)}`}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className={`font-semibold text-sm ${getTextColor(step.status)}`}>
                      {step.title}
                    </h3>
                    {step.approver && (
                      <p className={`text-xs mt-1 ${getTextColor(step.status)}`}>
                        Approver: <span className="font-medium">{step.approver}</span>
                      </p>
                    )}
                  </div>
                  <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getTextColor(step.status)}`}>
                    {step.status.charAt(0).toUpperCase() + step.status.slice(1)}
                  </span>
                </div>

                {step.comment && (
                  <p className={`text-xs mt-2 ${getTextColor(step.status)}`}>
                    {step.comment}
                  </p>
                )}

                <div className={`text-xs mt-3 ${getTextColor(step.status)} opacity-75`}>
                  {formatDate(step.timestamp)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
