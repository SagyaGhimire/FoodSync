
import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/organization/dashboard", icon: "▦" },
  {
    name: "Donation Requests",
    path: "/organization/donation-requests",
    icon: "♧",
    notification: true,
  },
  { name: "Received Donations", path: "/organization/donations", icon: "▤" },
  { name: "Food Requirements", path: "/organization/requirements", icon: "♡" },
  { name: "Capacity & Payment", path: "/organization/capacity", icon: "▣" },
  { name: "Reports & Analytics", path: "/organization/reports", icon: "▥" },
  {
    name: "Notifications",
    path: "/organization/notifications",
    icon: "♧",
    notification: true,
  },
  { name: "Organisation Profile", path: "/organization/profile", icon: "♙" },
  { name: "Settings", path: "/organization/settings", icon: "⚙" },
];

function OrganizationSidebar() {
  return (
    <aside className="organization-sidebar">
      <div className="organization-brand">
        <div className="organization-brand-logo">A</div>
        <div className="organization-brand-text">
          <h2>Aashish Foundation</h2>
          <span>RECIPIENT ORGANISATION</span>
        </div>
      </div>

      <nav className="organization-navigation">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `organization-nav-link ${isActive ? "active" : ""}`
            }
          >
            <span className="organization-nav-icon">{item.icon}</span>
            <span className="organization-nav-label">{item.name}</span>

            {item.notification && (
              <span className="organization-notification-count">5</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="organization-sidebar-bottom">
        <NavLink
          to="/organization/profile"
          className={({ isActive }) =>
            `organization-sidebar-profile-link ${isActive ? "active" : ""}`
          }
        >
          <div className="organization-profile">
            <div className="organization-avatar">NT</div>
            <div className="organization-profile-info">
              <strong>Nirajan Thapa</strong>
              <span>Organisation Representative</span>
            </div>
          </div>
        </NavLink>

        <button
          type="button"
          className="organization-logout"
          onClick={() => (window.location.href = "/login")}
        >
          <span>↪</span>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default OrganizationSidebar;
