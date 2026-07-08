function StatusBadge({ status }) {
  const type = status.toLowerCase().replace(/\s+/g, '-');
  return <span className={`status-badge status-${type}`}>{status}</span>;
}

export default StatusBadge;
