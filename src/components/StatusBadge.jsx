import './StatusBadge.css';

function StatusBadge({ label, variant = 'ready', showSquare = true }) {
  return (
    <span className={`status-tag status-tag--${variant}`}>
      {showSquare && <span className="status-tag__pip" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

export default StatusBadge;
