// Format currency values
export const formatCurrency = (value, currency = 'USD') => {
  if (!value && value !== 0) return '—';
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return formatter.format(value);
};

// Format date values
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Format date with time
export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Format time only
export const formatTime = (dateStr) => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

// Format percentage
export const formatPercentage = (value, decimals = 1) => {
  if (!value && value !== 0) return '—';
  return `${(value).toFixed(decimals)}%`;
};

// Truncate text with ellipsis
export const truncateText = (text, length = 50) => {
  if (!text) return '—';
  if (text.length <= length) return text;
  return `${text.substring(0, length)}...`;
};

// Format status label (convert ENUM to Title Case)
export const formatStatusLabel = (status) => {
  if (!status) return '—';
  return status
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

// Format role label
export const formatRoleLabel = (role) => {
  if (!role) return '—';
  const roleMap = {
    procurement_officer: 'Procurement Officer',
    approver: 'Approver',
    auditor: 'Auditor',
    vendor: 'Vendor',
    admin: 'Admin',
  };
  return roleMap[role?.toLowerCase()] || role;
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return 'U';
  return name
    .split(' ')
    .slice(0, 2)
    .map(n => n.charAt(0).toUpperCase())
    .join('');
};
