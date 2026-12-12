
import StatCard from './StatCard'

const statistics = [
  {
    title: 'Total Users',
    value: '1,248',
    change: '+12.5%',
    description: 'from last month',
    icon: '♙',
    positive: true,
  },
  {
    title: 'Restaurants',
    value: '186',
    change: '+8.2%',
    description: 'from last month',
    icon: '♧',
    positive: true,
  },
  {
    title: 'Recipient Organisations',
    value: '94',
    change: '+6.4%',
    description: 'from last month',
    icon: '▤',
    positive: true,
  },
  {
    title: 'Total Donations',
    value: '2,456',
    change: '+15.8%',
    description: 'from last month',
    icon: '♧',
    positive: true,
  },
  {
    title: 'Completed Donations',
    value: '2,184',
    change: '+10.3%',
    description: 'from last month',
    icon: '✓',
    positive: true,
  },
  {
    title: 'Food Redistributed',
    value: '8,420 kg',
    change: '+18.6%',
    description: 'from last month',
    icon: '♧',
    positive: true,
  },
]

function DashboardStats() {
  return (
    <section className="dashboard-stats">
      {statistics.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </section>
  )
}

export default DashboardStats
