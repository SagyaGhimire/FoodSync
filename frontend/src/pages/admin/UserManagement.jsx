
import { useMemo, useState } from "react";
import "./UserManagement.css";

const initialUsers = [
  {
    id: "USR-1042",
    name: "Aarav Shrestha",
    email: "aarav@himalayanhearth.np",
    type: "Restaurant",
    registered: "2026-08-14",
    status: "Active",
  },
  {
    id: "USR-1089",
    name: "Sita Gurung",
    email: "sita@kcfo.org.np",
    type: "Recipient Organisation",
    registered: "2026-09-02",
    status: "Active",
  },
  {
    id: "USR-1204",
    name: "Sujan Prajapati",
    email: "sujan@clayoven.np",
    type: "Restaurant",
    registered: "2026-12-11",
    status: "Pending",
  },
  {
    id: "USR-0971",
    name: "Bikash Gurung",
    email: "bikash@lakesideharvest.np",
    type: "Restaurant",
    registered: "2026-06-19",
    status: "Suspended",
  },
  {
    id: "USR-1210",
    name: "Nisha Thapa",
    email: "nisha@greenplate.np",
    type: "Restaurant",
    registered: "2026-12-13",
    status: "Active",
  },
  {
    id: "USR-1215",
    name: "Ramesh Adhikari",
    email: "ramesh@hopefoundation.np",
    type: "Recipient Organisation",
    registered: "2026-12-15",
    status: "Pending",
  },
  {
    id: "USR-1218",
    name: "Prakriti Basnet",
    email: "prakriti@foodcorner.np",
    type: "Restaurant",
    registered: "2026-12-16",
    status: "Active",
  },
  {
    id: "USR-1220",
    name: "Manish Karki",
    email: "manish@communitycare.np",
    type: "Recipient Organisation",
    registered: "2026-12-17",
    status: "Suspended",
  },
];

function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [userType, setUserType] = useState("All User Types");
  const [status, setStatus] = useState("All Statuses");
  const [date, setDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    type: "Restaurant",
  });

  const usersPerPage = 4;

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.id.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        userType === "All User Types" || user.type === userType;

      const matchesStatus =
        status === "All Statuses" || user.status === status;

      const matchesDate = !date || user.registered === date;

      return matchesSearch && matchesType && matchesStatus && matchesDate;
    });
  }, [users, search, userType, status, date]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / usersPerPage));
  const startIndex = (currentPage - 1) * usersPerPage;
  const visibleUsers = filteredUsers.slice(
    startIndex,
    startIndex + usersPerPage
  );

  const activeUsers = users.filter((user) => user.status === "Active").length;
  const pendingUsers = users.filter((user) => user.status === "Pending").length;
  const suspendedUsers = users.filter(
    (user) => user.status === "Suspended"
  ).length;

  const updateStatus = (userId, newStatus) => {
    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.id === userId ? { ...user, status: newStatus } : user
      )
    );

    if (selectedUser?.id === userId) {
      setSelectedUser((previousUser) => ({
        ...previousUser,
        status: newStatus,
      }));
    }
  };

  const handleAddUser = (event) => {
    event.preventDefault();

    const user = {
      id: `USR-${Date.now().toString().slice(-4)}`,
      name: newUser.name.trim(),
      email: newUser.email.trim(),
      type: newUser.type,
      registered: new Date().toISOString().slice(0, 10),
      status: "Pending",
    };

    setUsers((previousUsers) => [user, ...previousUsers]);
    setNewUser({ name: "", email: "", type: "Restaurant" });
    setShowAddForm(false);
    setSearch("");
    setUserType("All User Types");
    setStatus("All Statuses");
    setDate("");
    setCurrentPage(1);
  };

  const exportUsers = () => {
    const headers = [
      "User ID",
      "Name",
      "Email",
      "User Type",
      "Registered",
      "Status",
    ];

    const rows = filteredUsers.map((user) => [
      user.id,
      user.name,
      user.email,
      user.type,
      user.registered,
      user.status,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "foodsync-users.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatDate = (value) =>
    new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const resetFilters = () => {
    setSearch("");
    setUserType("All User Types");
    setStatus("All Statuses");
    setDate("");
    setCurrentPage(1);
  };

  return (
    <div className="user-management">
      <section className="user-page-heading">
        <div>
          <h1>All Registered Accounts</h1>
          <p>Manage all FoodSync users and their account status.</p>
        </div>

        <div className="user-heading-actions">
          <button className="user-export-btn" onClick={exportUsers}>
            <span>↓</span> Export
          </button>
          <button
            className="user-add-btn"
            onClick={() => setShowAddForm(true)}
          >
            <span>＋</span> Add User
          </button>
        </div>
      </section>

      <section className="user-stats-grid">
        <div className="user-stat-card">
          <span>Total Users</span>
          <strong>{users.length}</strong>
          <small>All registered roles</small>
        </div>

        <div className="user-stat-card">
          <span>Active Users</span>
          <strong className="active-number">{activeUsers}</strong>
          <small>Verified & operational</small>
        </div>

        <div className="user-stat-card">
          <span>Pending Approval</span>
          <strong className="pending-number">{pendingUsers}</strong>
          <small>Awaiting admin review</small>
        </div>

        <div className="user-stat-card">
          <span>Suspended Users</span>
          <strong className="suspended-number">{suspendedUsers}</strong>
          <small>Temporarily restricted</small>
        </div>
      </section>

      <section className="user-table-card">
        <div className="user-filter-bar">
          <div className="user-search-field">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <select
            value={userType}
            onChange={(event) => {
              setUserType(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option>All User Types</option>
            <option>Restaurant</option>
            <option>Recipient Organisation</option>
          </select>

          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Suspended</option>
          </select>

          <input
            className="user-date-filter"
            type="date"
            value={date}
            onChange={(event) => {
              setDate(event.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by registration date"
          />
        </div>

        <div className="user-table-scroll">
          <table className="users-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>User Type</th>
                <th>Registered</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {visibleUsers.length > 0 ? (
                visibleUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="user-id-cell">{user.id}</td>
                    <td className="user-name-cell">{user.name}</td>
                    <td className="user-email-cell">{user.email}</td>
                    <td>{user.type}</td>
                    <td>{formatDate(user.registered)}</td>
                    <td>
                      <span
                        className={`user-status status-${user.status.toLowerCase()}`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <div className="user-row-actions">
                        <button
                          className="view-user-btn"
                          onClick={() => setSelectedUser(user)}
                        >
                          View Details
                        </button>

                        {user.status === "Active" && (
                          <button
                            className="suspend-user-btn"
                            onClick={() => updateStatus(user.id, "Suspended")}
                          >
                            Suspend
                          </button>
                        )}

                        {user.status === "Pending" && (
                          <button
                            className="approve-user-btn"
                            onClick={() => updateStatus(user.id, "Active")}
                          >
                            Approve
                          </button>
                        )}

                        {user.status === "Suspended" && (
                          <button
                            className="reactivate-user-btn"
                            onClick={() => updateStatus(user.id, "Active")}
                          >
                            Reactivate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="user-empty-state">
                    No users found. Try changing your search or filters.
                    <button onClick={resetFilters}>Clear filters</button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="user-table-footer">
          <span>
            Showing {filteredUsers.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + usersPerPage, filteredUsers.length)} of{" "}
            {filteredUsers.length} users
          </span>

          <div className="user-pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              Previous
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {selectedUser && (
        <div className="user-modal-overlay" onClick={() => setSelectedUser(null)}>
          <div
            className="user-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="user-modal-heading">
              <div>
                <h2>User Details</h2>
                <p>Account information and status</p>
              </div>
              <button onClick={() => setSelectedUser(null)}>×</button>
            </div>

            <div className="user-detail-list">
              <div><span>User ID</span><strong>{selectedUser.id}</strong></div>
              <div><span>Name</span><strong>{selectedUser.name}</strong></div>
              <div><span>Email</span><strong>{selectedUser.email}</strong></div>
              <div><span>User Type</span><strong>{selectedUser.type}</strong></div>
              <div><span>Registered</span><strong>{formatDate(selectedUser.registered)}</strong></div>
              <div>
                <span>Status</span>
                <strong>{selectedUser.status}</strong>
              </div>
            </div>

            <div className="user-modal-actions">
              {selectedUser.status === "Pending" && (
                <button
                  className="approve-user-btn"
                  onClick={() => updateStatus(selectedUser.id, "Active")}
                >
                  Approve User
                </button>
              )}
              {selectedUser.status === "Active" && (
                <button
                  className="suspend-user-btn"
                  onClick={() => updateStatus(selectedUser.id, "Suspended")}
                >
                  Suspend User
                </button>
              )}
              {selectedUser.status === "Suspended" && (
                <button
                  className="reactivate-user-btn"
                  onClick={() => updateStatus(selectedUser.id, "Active")}
                >
                  Reactivate User
                </button>
              )}
              <button
                className="user-close-btn"
                onClick={() => setSelectedUser(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddForm && (
        <div className="user-modal-overlay" onClick={() => setShowAddForm(false)}>
          <form
            className="user-modal add-user-modal"
            onSubmit={handleAddUser}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="user-modal-heading">
              <div>
                <h2>Add New User</h2>
                <p>Enter the new account information.</p>
              </div>
              <button type="button" onClick={() => setShowAddForm(false)}>
                ×
              </button>
            </div>

            <label>
              Full Name
              <input
                type="text"
                value={newUser.name}
                onChange={(event) =>
                  setNewUser({ ...newUser, name: event.target.value })
                }
                placeholder="Enter full name"
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                value={newUser.email}
                onChange={(event) =>
                  setNewUser({ ...newUser, email: event.target.value })
                }
                placeholder="Enter email address"
                required
              />
            </label>

            <label>
              User Type
              <select
                value={newUser.type}
                onChange={(event) =>
                  setNewUser({ ...newUser, type: event.target.value })
                }
              >
                <option>Restaurant</option>
                <option>Recipient Organisation</option>
              </select>
            </label>

            <div className="user-modal-actions">
              <button type="button" className="user-close-btn" onClick={() => setShowAddForm(false)}>
                Cancel
              </button>
              <button type="submit" className="user-add-btn">
                Add User
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default UserManagement;
