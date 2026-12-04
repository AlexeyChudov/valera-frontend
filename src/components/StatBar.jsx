function StatBar({ title, value, min = 0, max = 100 }) {
  const percent = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));

  return (
    <div className="stat-row">
      <div className="stat-heading">
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
      <div className="progress">
        <div className="progress-value" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default StatBar;
