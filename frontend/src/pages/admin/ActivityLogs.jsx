
import { useMemo, useState } from "react";
import "./ActivityLogs.css";

const initialActivities = [
  {
    id: "ACT-9041",
    user: "Sujan Prajapati",
    role: "Restaurant",
    action: "User registered",
    description: "Submitted sample registration for Bhaktapur Clay Oven",
    date: "2026-12-11",
    time: "14:22",
    status: "Success",
  },
  {
    id: "ACT-9040",
    user: "Sita Gurung",
    role: "Recipient Organisation",
    action: "Donation accepted",
    description: "Accepted DON-2412 (12.0 kg Lentil & Vegetable Curry)",
    date: "2026-12-11",
    time: "13:50",
    status: "Success",
  },
  {
    id: "ACT-9039",
    user: "Aarav Shrestha",
    role: "Restaurant",
    action: "Donation created",
    description: "Created DON-2415 after confirming 18.5 kg surplus",
    date: "2026-12-11",
    time: "13:10",
    status: "Success",
  },
  {
    id: "ACT-9038",
    user: "Sagya Ghimire",
    role: "Admin",
    action: "Account suspended",
    description: "Suspended Lakeside Harvest Cafe (USR-0971) pending review",
    date: "2026-12-10",
    time: "17:45",
    status: "Warning",
  },
];

function ActivityLogs() {
  const [activities, setActivities] = useState(initialActivities);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [dateFilter, setDateFilter] = useState("");

  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const searchTerm = search.trim().toLowerCase();

      const matchesSearch =
        activity.id.toLowerCase().includes(searchTerm) ||
        activity.user.toLowerCase().includes(searchTerm) ||
        activity.description.toLowerCase().includes(searchTerm) ||
        activity.action.toLowerCase().includes(searchTerm);

      const matchesRole =
        roleFilter === "All Roles" || activity.role === roleFilter;

      const matchesStatus =
        statusFilter === "All Statuses" ||
        activity.status === statusFilter;

      const matchesDate =
        !dateFilter || activity.date === dateFilter;

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus &&
        matchesDate
      );
    });
  }, [activities, search, roleFilter, statusFilter, dateFilter]);

  const resetFilters = () => {
    setSearch("");
    setRoleFilter("All Roles");
    setStatusFilter("All Statuses");
    setDateFilter("");
  };

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const exportCSV = () => {
    const headers = [
      "Activity ID",
      "User",
      "Role",
      "Action",
      "Description",
      "Date",
      "Time",
      "Status",
    ];

    const rows = filteredActivities.map((activity) => [
      activity.id,
      activity.user,
      activity.role,
      activity.action,
      activity.description,
      activity.date,
      activity.time,
      activity.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "foodsync-activity-logs.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="activity-logs-page">
      <section className="activity-logs-card">
        <div className="activity-logs-filters">
          <div className="activity-search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search activity ID, user, or description..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            aria-label="Filter by role"
          >
            <option>All Roles</option>
            <option>Admin</option>
            <option>Restaurant</option>
            <option>Recipient Organisation</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
          >
            <option>All Statuses</option>
            <option>Success</option>
            <option>Warning</option>
          </select>

          <input
            className="activity-date-filter"
            type="date"
            value={dateFilter}
            onChange={(event) => setDateFilter(event.target.value)}
            aria-label="Filter by activity date"
          />
        </div>

        <div className="activity-table-scroll">
          <table className="activity-table">
            <thead>
              <tr>
                <th>Activity ID</th>
                <th>User</th>
                <th>Role</th>
                <th>Action</th>
                <th>Description</th>
                <th>Date &amp; Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredActivities.length > 0 ? (
                filteredActivities.map((activity) => (
                  <tr key={activity.id}>
                    <td className="activity-id-cell">
                      {activity.id.slice(0, 4)}-
                      <br />
                      {activity.id.slice(4)}
                    </td>

                    <td className="activity-user-cell">
                      {activity.user}
                    </td>

                    <td className="activity-role-cell">
                      {activity.role}
                    </td>

                    <td className="activity-action-cell">
                      {activity.action}
                    </td>

                    <td className="activity-description-cell">
                      {activity.description}
                    </td>

                    <td className="activity-date-cell">
                      {formatDate(activity.date)},
                      <br />
                      {activity.time}
                    </td>

                    <td>
                      <span
                        className={`activity-status activity-status-${activity.status.toLowerCase()}`}
                      >
                        {activity.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="activity-empty-state">
                    No activity records found.
                    <button onClick={resetFilters}>Clear filters</button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="activity-table-footer">
          <span>
            Showing {filteredActivities.length} of {activities.length} sample activities
          </span>

          <div>
            <button onClick={resetFilters}>Reset Filters</button>
            <button onClick={exportCSV}>Export CSV</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ActivityLogs;
