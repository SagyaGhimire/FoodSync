
import { useState } from 'react'

function AdminHeader() {
  const [search, setSearch] = useState('')

  return (
    <header className="admin-header">
      <div className="admin-breadcrumb">
        <span>Admin Panel</span>
        <span className="breadcrumb-divider">/</span>
        <strong>Dashboard</strong>
      </div>

      <div className="admin-header-actions">
        <div className="admin-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search users, restaurants, donations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          type="button"
          className="header-icon-button"
          aria-label="Notifications"
        >
          ♧
          <span className="header-notification-dot"></span>
        </button>

        <button type="button" className="admin-user-button">
          <span className="header-avatar">SG</span>
          <span>Sagya Ghimire</span>
          <span className="dropdown-arrow">⌄</span>
        </button>
      </div>
    </header>
  )
}

export default AdminHeader
