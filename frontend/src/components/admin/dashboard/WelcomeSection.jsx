
import { Link } from 'react-router-dom'

function WelcomeSection() {
  return (
    <section className="welcome-section">
      <div className="welcome-text">
        <h1>Welcome back, Sagya!</h1>
        <p>
          Here's what's happening with your FoodSync platform today.
        </p>
      </div>

      <div className="welcome-actions">
        <Link to="/admin/users" className="quick-action primary-action">
          + Manage Users
        </Link>

        <Link to="/admin/reports" className="quick-action secondary-action">
          View Reports
        </Link>
      </div>
    </section>
  )
}

export default WelcomeSection
