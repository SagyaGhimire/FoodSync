
import { useMemo, useState } from "react";
import "./DonationManagement.css";

const initialDonations = [
  {
    id: "DON-2415",
    restaurant: "Himalayan Hearth Kitchen",
    foodItem: "Dal Bhat & Seasonal Tarkari",
    category: "Cooked Meals",
    quantity: 18.5,
    recipient: "Kathmandu Community Food Bank",
    deadline: "2026-12-19T21:00",
    status: "Pending",
    restaurantLocation: "Kathmandu",
    recipientLocation: "Kathmandu",
    description: "Freshly prepared meals available for redistribution.",
  },
  {
    id: "DON-2412",
    restaurant: "Himalayan Hearth Kitchen",
    foodItem: "Wholegrain Bread & Rolls",
    category: "Bakery",
    quantity: 12,
    recipient: "Kathmandu Community Food Bank",
    deadline: "2026-12-19T20:30",
    status: "Accepted",
    restaurantLocation: "Kathmandu",
    recipientLocation: "Kathmandu",
    description: "Fresh bakery items available for collection.",
  },
  {
    id: "DON-2409",
    restaurant: "Patan Courtyard Bistro",
    foodItem: "Veg Pulao & Lentil Curry",
    category: "Cooked Meals",
    quantity: 19,
    recipient: "Lalitpur Annapurna Trust",
    deadline: "2026-12-18T21:30",
    status: "Completed",
    restaurantLocation: "Lalitpur",
    recipientLocation: "Lalitpur",
    description: "Prepared vegetarian meals successfully redistributed.",
  },
  {
    id: "DON-2407",
    restaurant: "Lakeside Harvest Cafe",
    foodItem: "Fresh Mixed Salad Greens",
    category: "Fresh Produce",
    quantity: 9.5,
    recipient: "Pokhara Valley Relief Kitchen",
    deadline: "2026-12-18T19:00",
    status: "Rejected",
    restaurantLocation: "Pokhara",
    recipientLocation: "Pokhara",
    description: "The recipient could not accept this donation.",
  },
];

function DonationManagement() {
  const [donations, setDonations] = useState(initialDonations);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [deadlineFilter, setDeadlineFilter] = useState("");
  const [selectedDonation, setSelectedDonation] = useState(null);

  const filteredDonations = useMemo(() => {
    return donations.filter((donation) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        donation.id.toLowerCase().includes(searchValue) ||
        donation.restaurant.toLowerCase().includes(searchValue) ||
        donation.recipient.toLowerCase().includes(searchValue) ||
        donation.foodItem.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All Statuses" ||
        donation.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All Categories" ||
        donation.category === categoryFilter;

      const matchesDeadline =
        !deadlineFilter ||
        donation.deadline.slice(0, 10) === deadlineFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesDeadline
      );
    });
  }, [donations, search, statusFilter, categoryFilter, deadlineFilter]);

  const updateDonationStatus = (id, status) => {
    setDonations((previous) =>
      previous.map((donation) =>
        donation.id === id ? { ...donation, status } : donation
      )
    );

    setSelectedDonation((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
  };

  const formatDeadline = (date) => {
    const parsedDate = new Date(date);

    return {
      date: parsedDate.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      }),
      time: parsedDate.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
    };
  };

  const formatFullDeadline = (date) =>
    new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const totalCount = 4920;
  const pendingCount = 18;
  const acceptedCount = 182;
  const rejectedCount = 105;
  const completedCount = 4615;

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All Statuses");
    setCategoryFilter("All Categories");
    setDeadlineFilter("");
  };

  return (
    <div className="donation-management">
      <section className="donation-stats-grid">
        <div className="donation-stat-card">
          <span>Total Donations</span>
          <strong>{totalCount.toLocaleString("en-US")}</strong>
        </div>

        <div className="donation-stat-card">
          <span>Pending</span>
          <strong className="donation-pending-number">{pendingCount}</strong>
        </div>

        <div className="donation-stat-card">
          <span>Accepted</span>
          <strong className="donation-accepted-number">{acceptedCount}</strong>
        </div>

        <div className="donation-stat-card">
          <span>Rejected</span>
          <strong className="donation-rejected-number">{rejectedCount}</strong>
        </div>

        <div className="donation-stat-card">
          <span>Completed</span>
          <strong className="donation-completed-number">
            {completedCount.toLocaleString("en-US")}
          </strong>
        </div>
      </section>

      <section className="donation-table-card">
        <div className="donation-filter-bar">
          <div className="donation-search-field">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by ID, restaurant, or recipient..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All Statuses</option>
            <option>Pending</option>
            <option>Accepted</option>
            <option>Rejected</option>
            <option>Completed</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <option>All Categories</option>
            <option>Cooked Meals</option>
            <option>Bakery</option>
            <option>Fresh Produce</option>
          </select>

          <input
            className="donation-date-filter"
            type="date"
            value={deadlineFilter}
            onChange={(event) => setDeadlineFilter(event.target.value)}
            aria-label="Filter by deadline date"
          />
        </div>

        <div className="donation-table-scroll">
          <table className="donations-table">
            <thead>
              <tr>
                <th>Donation ID</th>
                <th>Restaurant</th>
                <th>Food Item</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Recipient</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDonations.length > 0 ? (
                filteredDonations.map((donation) => {
                  const deadline = formatDeadline(donation.deadline);

                  return (
                    <tr key={donation.id}>
                      <td className="donation-id-cell">{donation.id}</td>
                      <td className="donation-restaurant-cell">
                        {donation.restaurant}
                      </td>
                      <td>{donation.foodItem}</td>
                      <td>{donation.category}</td>
                      <td>{donation.quantity} kg</td>
                      <td className="donation-recipient-cell">
                        {donation.recipient}
                      </td>
                      <td>
                        <span className="donation-deadline">
                          {deadline.date},
                          <br />
                          {deadline.time}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`donation-status donation-status-${donation.status.toLowerCase()}`}
                        >
                          {donation.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="donation-details-btn"
                          onClick={() => setSelectedDonation(donation)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="9" className="donation-empty-state">
                    No donations found.
                    <button onClick={resetFilters}>Clear filters</button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="donation-table-footer">
          <span>
            Showing {filteredDonations.length} of {donations.length} sample donations
          </span>
          <button onClick={resetFilters}>Reset Filters</button>
        </div>
      </section>

      {selectedDonation && (
        <div
          className="donation-modal-overlay"
          onClick={() => setSelectedDonation(null)}
        >
          <div
            className="donation-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="donation-modal-heading">
              <div>
                <h2>Donation Details</h2>
                <p>Donation information and redistribution status</p>
              </div>
              <button onClick={() => setSelectedDonation(null)}>×</button>
            </div>

            <div className="donation-detail-list">
              <div>
                <span>Donation ID</span>
                <strong>{selectedDonation.id}</strong>
              </div>
              <div>
                <span>Restaurant</span>
                <strong>{selectedDonation.restaurant}</strong>
              </div>
              <div>
                <span>Restaurant Location</span>
                <strong>{selectedDonation.restaurantLocation}</strong>
              </div>
              <div>
                <span>Food Item</span>
                <strong>{selectedDonation.foodItem}</strong>
              </div>
              <div>
                <span>Food Category</span>
                <strong>{selectedDonation.category}</strong>
              </div>
              <div>
                <span>Quantity</span>
                <strong>{selectedDonation.quantity} kg</strong>
              </div>
              <div>
                <span>Recipient Organisation</span>
                <strong>{selectedDonation.recipient}</strong>
              </div>
              <div>
                <span>Recipient Location</span>
                <strong>{selectedDonation.recipientLocation}</strong>
              </div>
              <div>
                <span>Collection Deadline</span>
                <strong>{formatFullDeadline(selectedDonation.deadline)}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{selectedDonation.status}</strong>
              </div>
            </div>

            <div className="donation-description">
              <span>Description</span>
              <p>{selectedDonation.description}</p>
            </div>

            <div className="donation-modal-actions">
              {selectedDonation.status === "Pending" && (
                <>
                  <button
                    className="donation-accept-btn"
                    onClick={() =>
                      updateDonationStatus(selectedDonation.id, "Accepted")
                    }
                  >
                    Accept Donation
                  </button>
                  <button
                    className="donation-reject-btn"
                    onClick={() =>
                      updateDonationStatus(selectedDonation.id, "Rejected")
                    }
                  >
                    Reject Donation
                  </button>
                </>
              )}

              {selectedDonation.status === "Accepted" && (
                <button
                  className="donation-complete-btn"
                  onClick={() =>
                    updateDonationStatus(selectedDonation.id, "Completed")
                  }
                >
                  Mark as Completed
                </button>
              )}

              <button
                className="donation-close-btn"
                onClick={() => setSelectedDonation(null)}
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

export default DonationManagement;
