
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts'

const donationData = [
  { month: 'July', received: 120, completed: 95 },
  { month: 'August', received: 145, completed: 118 },
  { month: 'September', received: 170, completed: 140 },
  { month: 'October', received: 155, completed: 132 },
  { month: 'November', received: 195, completed: 168 },
  { month: 'December', received: 225, completed: 198 }
]

function DonationActivity() {
  return (
    <section className="dashboard-panel donation-activity">
      <div className="panel-heading">
        <div>
          <h2>Donation Activity</h2>
          <p>Monthly donation performance overview</p>
        </div>

        <span className="chart-period">Last 6 Months</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={donationData}
            margin={{ top: 15, right: 15, left: -15, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#eee8ed"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#817783', fontSize: 11 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#817783', fontSize: 11 }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #eee8ed',
                fontSize: '12px'
              }}
            />

            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{
                fontSize: '11px',
                paddingBottom: '15px'
              }}
            />

            <Line
              type="monotone"
              dataKey="received"
              name="Received"
              stroke="#633d59"
              strokeWidth={3}
              dot={{ r: 4, fill: '#633d59' }}
              activeDot={{ r: 6 }}
            />

            <Line
              type="monotone"
              dataKey="completed"
              name="Completed"
              stroke="#d6b75e"
              strokeWidth={3}
              dot={{ r: 4, fill: '#d6b75e' }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default DonationActivity
