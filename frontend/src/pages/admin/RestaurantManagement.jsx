
import { useMemo, useState } from "react";
import "./RestaurantManagement.css";

const initialRestaurants = [
  {
    id: "RST-1042",
    name: "Himalayan Hearth Kitchen",
    owner: "Aarav Shrestha",
    location: "Kathmandu",
    registered: "2026-08-14",
    verification: "Approved (Sample)",
    accountStatus: "Active",
    email: "aarav@himalayanhearth.np",
  },
  {
    id: "RST-1089",
    name: "Patan Courtyard Bistro",
    owner: "Prativa Maharjan",
    location: "Lalitpur",
    registered: "2026-09-02",
    verification: "Approved (Sample)",
    accountStatus: "Active",
    email: "prativa@patancourtyard.np",
  },
  {
    id: "RST-1204",
    name: "Bhaktapur Clay Oven",
    owner: "Sujan Prajapati",
    location: "Bhaktapur",
    registered: "2026-12-11",
    verification: "Pending",
    accountStatus: "Pending",
    email: "sujan@clayoven.np",
  },
  {
    id: "RST-0971",
    name: "Lakeside Harvest Cafe",
    owner: "Bikash Gurung",
    location: "Pokhara",
    registered: "2026-06-19",
    verification: "Approved (Sample)",
    accountStatus: "Suspended",
    email: "bikash@lakesideharvest.np",
  },
  {
    id: "RST-1215",
    name: "Narayani Spice Kitchen",
    owner: "Ramesh Adhikari",
    location: "Chitwan",
    registered: "2026-09-28",
    verification: "Approved (Sample)",
    accountStatus: "Active",
    email: "ramesh@narayanispice.np",
  },
];

function RestaurantManagement() {
  const [restaurants, setRestaurants] = useState(initialRestaurants);
  const [search, setSearch] = useState("");
  const [verificationFilter, setVerificationFilter] = useState("All Verification Statuses");
  const [accountFilter, setAccountFilter] = useState("All Account Statuses");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        restaurant.name.toLowerCase().includes(searchValue) ||
        restaurant.owner.toLowerCase().includes(searchValue) ||
        restaurant.email.toLowerCase().includes(searchValue);

      const matchesVerification =
        verificationFilter === "All Verification Statuses" ||
        restaurant.verification === verificationFilter;

      const matchesAccount =
        accountFilter === "All Account Statuses" ||
        restaurant.accountStatus === accountFilter;

      const matchesLocation =
        locationFilter === "All Locations" ||
        restaurant.location === locationFilter;

      return (
        matchesSearch &&
        matchesVerification &&
        matchesAccount &&
        matchesLocation
      );
    });
  }, [
    restaurants,
    search,
    verificationFilter,
    accountFilter,
    locationFilter,
  ]);

  const updateRestaurant = (id, updates) => {
    setRestaurants((previous) =>
      previous.map((restaurant) =>
        restaurant.id === id
          ? { ...restaurant, ...updates }
          : restaurant
      )
    );

    setSelectedRestaurant((previous) =>
      previous?.id === id ? { ...previous, ...updates } : previous
    );
  };

  const approveRestaurant = (id) => {
    updateRestaurant(id, {
      verification: "Approved (Sample)",
      accountStatus: "Active",
    });
  };

  const suspendRestaurant = (id) => {
    updateRestaurant(id, {
      accountStatus: "Suspended",
    });
  };

  const reactivateRestaurant = (id) => {
    updateRestaurant(id, {
      accountStatus: "Active",
    });
  };

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const approvedCount = restaurants.filter(
    (restaurant) => restaurant.verification === "Approved (Sample)"
  ).length;

  const pendingCount = restaurants.filter(
    (restaurant) => restaurant.verification === "Pending"
  ).length;

  const suspendedCount = restaurants.filter(
    (restaurant) => restaurant.accountStatus === "Suspended"
  ).length;

  const resetFilters = () => {
    setSearch("");
    setVerificationFilter("All Verification Statuses");
    setAccountFilter("All Account Statuses");
    setLocationFilter("All Locations");
  };

  return (
    <div className="restaurant-management">
      <section className="restaurant-stats-grid">
        <div className="restaurant-stat-card">
          <span>Total Restaurants</span>
          <strong>312</strong>
        </div>

        <div className="restaurant-stat-card">
          <span>Approved Restaurants</span>
          <strong className="restaurant-approved-number">298</strong>
        </div>

        <div className="restaurant-stat-card">
          <span>Pending Approvals</span>
          <strong className="restaurant-pending-number">14</strong>
        </div>

        <div className="restaurant-stat-card">
          <span>Suspended Restaurants</span>
          <strong className="restaurant-suspended-number">6</strong>
        </div>
      </section>

      <section className="restaurant-table-card">
        <div className="restaurant-filter-bar">
          <div className="restaurant-search-field">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search restaurant or owner name..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={verificationFilter}
            onChange={(event) => setVerificationFilter(event.target.value)}
          >
            <option> Verification Status</option>
            <option>Approved (Sample)</option>
            <option>Pending</option>
          </select>

          <select
            value={accountFilter}
            onChange={(event) => setAccountFilter(event.target.value)}
          >
            <option> Account Status</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Suspended</option>
          </select>

          <select
            value={locationFilter}
            onChange={(event) => setLocationFilter(event.target.value)}
          >
            <option>Location</option>
            <option>Kathmandu</option>
            <option>Lalitpur</option>
            <option>Bhaktapur</option>
            <option>Pokhara</option>
            <option>Chitwan</option>
          </select>
        </div>

        <div className="restaurant-table-scroll">
          <table className="restaurants-table">
            <thead>
              <tr>
                <th>Restaurant Name</th>
                <th>Owner</th>
                <th>Location</th>
                <th>Registered</th>
                <th>Sample Status</th>
                <th>Account</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRestaurants.length > 0 ? (
                filteredRestaurants.map((restaurant) => (
                  <tr key={restaurant.id}>
                    <td className="restaurant-name-cell">
                      {restaurant.name}
                    </td>
                    <td>{restaurant.owner}</td>
                    <td>{restaurant.location}</td>
                    <td>{formatDate(restaurant.registered)}</td>
                    <td>
                      <span
                        className={`restaurant-status ${
                          restaurant.verification === "Pending"
                            ? "restaurant-status-pending"
                            : "restaurant-status-approved"
                        }`}
                      >
                        {restaurant.verification}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`restaurant-status restaurant-account-${restaurant.accountStatus.toLowerCase()}`}
                      >
                        {restaurant.accountStatus}
                      </span>
                    </td>
                    <td>
                      {restaurant.verification === "Pending" ? (
                        <button
                          className="restaurant-review-btn"
                          onClick={() => setSelectedRestaurant(restaurant)}
                        >
                          Review & Approve
                        </button>
                      ) : (
                        <button
                          className="restaurant-details-btn"
                          onClick={() => setSelectedRestaurant(restaurant)}
                        >
                          View Details
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="restaurant-empty-state">
                    No restaurants found.
                    <button onClick={resetFilters}>Clear filters</button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="restaurant-table-footer">
          Showing {filteredRestaurants.length} of {restaurants.length} sample restaurants
          <button onClick={resetFilters}>Reset Filters</button>
        </div>
      </section>

      {selectedRestaurant && (
        <div
          className="restaurant-modal-overlay"
          onClick={() => setSelectedRestaurant(null)}
        >
          <div
            className="restaurant-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="restaurant-modal-heading">
              <div>
                <h2>Restaurant Details</h2>
                <p>Restaurant registration and account information</p>
              </div>
              <button onClick={() => setSelectedRestaurant(null)}>×</button>
            </div>

            <div className="restaurant-detail-list">
              <div>
                <span>Restaurant ID</span>
                <strong>{selectedRestaurant.id}</strong>
              </div>
              <div>
                <span>Restaurant Name</span>
                <strong>{selectedRestaurant.name}</strong>
              </div>
              <div>
                <span>Owner</span>
                <strong>{selectedRestaurant.owner}</strong>
              </div>
              <div>
                <span>Email</span>
                <strong>{selectedRestaurant.email}</strong>
              </div>
              <div>
                <span>Location</span>
                <strong>{selectedRestaurant.location}</strong>
              </div>
              <div>
                <span>Registered</span>
                <strong>{formatDate(selectedRestaurant.registered)}</strong>
              </div>
              <div>
                <span>Verification Status</span>
                <strong>{selectedRestaurant.verification}</strong>
              </div>
              <div>
                <span>Account Status</span>
                <strong>{selectedRestaurant.accountStatus}</strong>
              </div>
            </div>

            <div className="restaurant-modal-actions">
              {selectedRestaurant.verification === "Pending" && (
                <button
                  className="restaurant-approve-btn"
                  onClick={() => approveRestaurant(selectedRestaurant.id)}
                >
                  Approve Restaurant
                </button>
              )}

              {selectedRestaurant.accountStatus === "Active" && (
                <button
                  className="restaurant-suspend-btn"
                  onClick={() => suspendRestaurant(selectedRestaurant.id)}
                >
                  Suspend Account
                </button>
              )}

              {selectedRestaurant.accountStatus === "Suspended" && (
                <button
                  className="restaurant-reactivate-btn"
                  onClick={() => reactivateRestaurant(selectedRestaurant.id)}
                >
                  Reactivate Account
                </button>
              )}

              <button
                className="restaurant-close-btn"
                onClick={() => setSelectedRestaurant(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RestaurantManagement;
