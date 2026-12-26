
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import OrganizationSidebar from "../components/organization/OrganizationSidebar";
import "../styles/OrganizationLayout.css";

const pageTitles = {
  dashboard: "Recipient Organisation Dashboard",
  requests: "Donation Requests",
  donations: "Received Donations",
  requirements: "Food Requirements",
  capacity: "Capacity & Payment",
  reports: "Reports & Analytics",
  notifications: "Notifications",
  profile: "Organisation Profile",
  settings: "Settings",
};

function OrganizationLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPage = location.pathname.split("/").filter(Boolean).pop();
  const pageTitle = pageTitles[currentPage] || "Organisation Dashboard";

  return (
    <div className="organization-layout">
      <OrganizationSidebar />

      <main className="organization-main">
        <header className="organization-header">
          <div className="organization-breadcrumb">
            <span>Recipient Organisation / {pageTitle}</span>
            <strong>{pageTitle}</strong>
          </div>

          <div className="organization-header-actions">
            <label className="organization-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search requests or donations..."
              />
            </label>

            <button
              type="button"
              className="organization-header-notification"
              onClick={() => navigate("/organization/notifications")}
              aria-label="Notifications"
            >
              ♧
              <span />
            </button>

            <button
              type="button"
              className="organization-user-button"
              onClick={() => navigate("/organization/profile")}
            >
              <span className="organization-header-avatar">NT</span>
              <span>Nirajan Thapa</span>
              <span className="organization-dropdown-arrow">⌄</span>
            </button>
          </div>
        </header>

        <section className="organization-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default OrganizationLayout;
