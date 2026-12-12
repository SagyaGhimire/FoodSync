
function StatCard({ title, value, change, description, icon, positive }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-title">{title}</span>
        <div className="stat-card-icon">{icon}</div>
      </div>

      <h2 className="stat-card-value">{value}</h2>

      <div className="stat-card-bottom">
        <span className={positive ? 'stat-change positive' : 'stat-change negative'}>
          {change}
        </span>
        <span className="stat-description">{description}</span>
      </div>
    </div>
  )
}

export default StatCard
