
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from 'recharts'

const statusData = [
  { name: 'Completed', value: 2184, color: '#633d59' },
  { name: 'Pending', value: 156, color: '#e9c96d' },
  { name: 'Accepted', value: 86, color: '#83a98b' },
  { name: 'Rejected', value: 30, color: '#d98282' }
]

function DonationStatusChart() {
  return (
    <section className="dashboard-panel status-chart-panel">
      <div className="panel-heading">
        <div>
          <h2>Donation Status Distribution</h2>
          <p>Overview of donation requests by status</p>
        </div>
      </div>

      <div className="status-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="45%"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
              nameKey="name"
            >
              {statusData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) => [value.toLocaleString(), 'Donations']}
            />

            <Legend
              verticalAlign="bottom"
              iconType="circle"
              wrapperStyle={{ fontSize: '11px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default DonationStatusChart
