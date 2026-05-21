// Color mappings for status badges and indicators
export const statusColors = {
  DRAFT: '#94a3b8',
  SUBMITTED: '#3b82f6',
  UNDER_REVIEW: '#f59e0b',
  APPROVED: '#10b981',
  RFQ_ISSUED: '#8b5cf6',
  QUOTED: '#06b6d4',
  PO_ISSUED: '#16a34a',
  REJECTED: '#ef4444',
  PENDING: '#f59e0b',
  APPROVED_VENDOR: '#10b981',
  REJECTED_VENDOR: '#ef4444',
  SUSPENDED: '#f59e0b',
};

export const badgeClasses = {
  success: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  warning: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100',
  danger: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
  info: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  secondary: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  purple: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100',
};

// Get badge color variant based on status
export const getBadgeVariant = (status) => {
  const statusUpper = status?.toUpperCase();
  
  if (['APPROVED', 'APPROVED_VENDOR', 'PO_ISSUED', 'QUOTED'].includes(statusUpper)) {
    return 'success';
  }
  if (['REJECTED', 'REJECTED_VENDOR'].includes(statusUpper)) {
    return 'danger';
  }
  if (['PENDING', 'UNDER_REVIEW', 'DRAFT', 'SUSPENDED', 'RFQ_ISSUED'].includes(statusUpper)) {
    return 'warning';
  }
  if (['SUBMITTED'].includes(statusUpper)) {
    return 'info';
  }
  return 'secondary';
};

// Compliance score color
export const getComplianceColor = (score) => {
  if (score >= 80) return '#16a34a'; // green
  if (score >= 60) return '#d97706'; // amber
  return '#dc2626'; // red
};

// Risk level color
export const getRiskColor = (level) => {
  const riskLower = level?.toLowerCase();
  if (riskLower === 'low') return '#16a34a';
  if (riskLower === 'medium') return '#f59e0b';
  if (riskLower === 'high') return '#ef4444';
  return '#94a3b8';
};

// Urgency color
export const getUrgencyColor = (urgency) => {
  const urgencyUpper = urgency?.toUpperCase();
  if (urgencyUpper === 'HIGH') return '#ef4444';
  if (urgencyUpper === 'MEDIUM') return '#f59e0b';
  if (urgencyUpper === 'LOW') return '#10b981';
  return '#94a3b8';
};
