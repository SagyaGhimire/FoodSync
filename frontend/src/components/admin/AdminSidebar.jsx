
import { NavLink } from 'react-router-dom'

const menuItems = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: '▦' },
  { name: 'User Management', path: '/admin/users', icon: '♙' },
  { name: 'Restaurants', path: '/admin/restaurants', icon: '♧' },
  { name: 'Recipient Organisations', path: '/admin/organisations', icon: '▤' },
  { name: 'Donations', path: '/admin/donations', icon: '♧' },
  { name: 'Reports & Analytics', path: '/admin/reports', icon: '▥' },
  { name: 'Activity Logs', path: '/admin/activity-logs', icon: '◷' },
  {
    name: 'Notifications',
    path: '/admin/notifications',
    icon: '♧',
    notification: true,
  },
  { name: 'Settings', path: '/admin/settings', icon: '⚙' },
]

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <div className="admin-brand-icon">F</div>
        <div>
          <h2>FoodSync</h2>
          <span>ADMIN PANEL</span>
        </div>
      </div>

      <nav className="admin-navigation">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.name}</span>

            {item.notification && (
              <span className="notification-count">4</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="admin-sidebar-bottom">
        <NavLink
          to="/admin/profile"
          className={({ isActive }) =>
            `admin-sidebar-profile-link ${isActive ? 'active' : ''}`
          }
        >
          <div className="admin-profile">
            <div className="admin-avatar">SG</div>
            <div className="admin-profile-info">
              <strong>Sagya Ghimire</strong>
              <span>System Administrator</span>
            </div>
          </div>
        </NavLink>

        <button
          type="button"
          className="admin-logout"
          onClick={() => window.location.href = '/login'}
        >
          <span>↪</span>
          Logout
        </button>
      </div>
    </aside>
  )
}

export default AdminSidebar
