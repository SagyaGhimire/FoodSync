import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts'

const registrationData = [
  { month: 'July', restaurants: 12, recipients: 6 },
  { month: 'August', restaurants: 18, recipients: 9 },
  { month: 'September', restaurants: 15, recipients: 11 },
  { month: 'October', restaurants: 24, recipients: 13 },
  { month: 'November', restaurants: 20, recipients: 16 },
  { month: 'December', restaurants: 28, recipients: 19 }
]

function UserRegistrationsChart() {
  return (
    <div className="dashboard-panel">
      <div className="panel-heading">
        <div>
          <h3>User Registrations</h3>
          <p>Monthly platform registrations</p>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={registrationData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />

            <Bar
              dataKey="restaurants"
              name="Restaurants"
              fill="#633d59"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="recipients"
              name="Recipients"
              fill="#e9c96d"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default UserRegistrationsChart