const STATUS_CONFIG = {
  Pending: {
    className: 'status-badge status-badge--pending',
    icon: '⏳',
  },
  'In Progress': {
    className: 'status-badge status-badge--progress',
    icon: '🔧',
  },
  Resolved: {
    className: 'status-badge status-badge--resolved',
    icon: '✅',
  },
};

function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.Pending;
  return (
    <span className={config.className}>
      <span aria-hidden="true">{config.icon}</span>
      <span>{status}</span>
    </span>
  );
}

export default StatusBadge;
