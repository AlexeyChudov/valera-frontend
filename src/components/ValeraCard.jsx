function ValeraCard({ valera, onClick }) {
  return (
    <button className="valera-card" onClick={onClick}>
      <div className="valera-avatar">{valera.name?.charAt(0)?.toUpperCase() || 'В'}</div>
      <div className="valera-card-info">
        <h3>{valera.name}</h3>
        <p>Здоровье: {valera.health}</p>
        <p>Алкоголь: {valera.alcohol}</p>
      </div>
      <span className="card-arrow">→</span>
    </button>
  );
}

export default ValeraCard;
