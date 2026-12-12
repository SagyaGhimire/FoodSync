const redistributionStats = [
  {
    title: 'Total Food Listed',
    value: '10,250 kg',
    description: 'Food listed by restaurants',
    icon: '🍱'
  },
  {
    title: 'Food Redistributed',
    value: '8,420 kg',
    description: 'Successfully collected food',
    icon: '♻️'
  },
  {
    title: 'Food Pending',
    value: '1,120 kg',
    description: 'Awaiting collection',
    icon: '⏳'
  },
  {
    title: 'Food Saved',
    value: '710 kg',
    description: 'Food saved from wastage',
    icon: '🌱'
  }
]

function RedistributionOverview() {
  return (
    <div className="redistribution-section">
      <div className="redistribution-heading">
        <div>
          <h3>Food Redistribution Overview</h3>
          <p>Summary of food redistribution across the platform</p>
        </div>
      </div>

      <div className="redistribution-grid">
        {redistributionStats.map((stat) => (
          <div className="redistribution-card" key={stat.title}>
            <div className="redistribution-icon">{stat.icon}</div>

            <div>
              <p className="redistribution-title">{stat.title}</p>
              <h3>{stat.value}</h3>
              <span>{stat.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RedistributionOverview