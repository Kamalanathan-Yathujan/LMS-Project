export default function StatCard({ label, value, tag }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-icon">{tag}</span>
      </div>
      <h3>{value}</h3>
      <p>{label}</p>
    </div>
  );
}
