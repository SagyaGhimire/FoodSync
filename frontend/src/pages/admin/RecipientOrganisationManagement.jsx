
import { useMemo, useState } from "react";
import "./RecipientOrganisationManagement.css";

const initialOrganisations = [
  {
    id: "ORG-1042",
    name: "Kathmandu Community Food Bank",
    contactPerson: "Sita Gurung",
    email: "sita@kcfo.org.np",
    phone: "9800001042",
    location: "Kathmandu",
    categories: ["Cooked Meals", "Bakery", "Produce"],
    capacity: 80,
    verification: "Approved (Sample)",
    accountStatus: "Active",
    registered: "2026-08-14",
    address: "Kathmandu, Nepal",
  },
  {
    id: "ORG-1089",
    name: "Lalitpur Annapurna Trust",
    contactPerson: "Nabin Tamang",
    email: "nabin@annapurnatrust.org.np",
    phone: "9800001089",
    location: "Lalitpur",
    categories: ["Cooked Meals", "Fresh Produce"],
    capacity: 60,
    verification: "Approved (Sample)",
    accountStatus: "Active",
    registered: "2026-09-02",
    address: "Lalitpur, Nepal",
  },
  {
    id: "ORG-1156",
    name: "Pokhara Valley Relief Kitchen",
    contactPerson: "Dipendra Thapa",
    email: "dipendra@pokhararelief.org.np",
    phone: "9800001156",
    location: "Pokhara",
    categories: ["Cooked Meals", "Fresh Produce"],
    capacity: 75,
    verification: "Approved (Sample)",
    accountStatus: "Active",
    registered: "2026-10-18",
    address: "Pokhara, Nepal",
  },
  {
    id: "ORG-1204",
    name: "Chitwan Sahaayata Kendra",
    contactPerson: "Sunita Chaudhary",
    email: "sunita@sahaayata.org.np",
    phone: "9800001204",
    location: "Chitwan",
    categories: ["Cooked Meals", "Bakery"],
    capacity: 55,
    verification: "Pending",
    accountStatus: "Pending",
    registered: "2026-12-11",
    address: "Chitwan, Nepal",
  },
  {
    id: "ORG-0971",
    name: "Bhaktapur Helping Hands",
    contactPerson: "Anil Shrestha",
    email: "anil@helpinghands.org.np",
    phone: "9800000971",
    location: "Bhaktapur",
    categories: ["Bakery", "Fresh Produce"],
    capacity: 45,
    verification: "Approved (Sample)",
    accountStatus: "Suspended",
    registered: "2026-06-19",
    address: "Bhaktapur, Nepal",
  },
];

function RecipientOrganisationManagement() {
  const [organisations, setOrganisations] = useState(initialOrganisations);
  const [search, setSearch] = useState("");
  const [verificationFilter, setVerificationFilter] = useState("All Verification Statuses");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [categoryFilter, setCategoryFilter] = useState("All Food Categories");
  const [selectedOrganisation, setSelectedOrganisation] = useState(null);

  const filteredOrganisations = useMemo(() => {
    return organisations.filter((organisation) => {
      const matchesSearch =
        organisation.name.toLowerCase().includes(search.toLowerCase()) ||
        organisation.contactPerson.toLowerCase().includes(search.toLowerCase());

      const matchesVerification =
        verificationFilter === "All Verification Statuses" ||
        organisation.verification === verificationFilter;

      const matchesLocation =
        locationFilter === "All Locations" ||
        organisation.location === locationFilter;

      const matchesCategory =
        categoryFilter === "All Food Categories" ||
        organisation.categories.includes(categoryFilter);

      return (
        matchesSearch &&
        matchesVerification &&
        matchesLocation &&
        matchesCategory
      );
    });
  }, [
    organisations,
    search,
    verificationFilter,
    locationFilter,
    categoryFilter,
  ]);

  const updateOrganisation = (id, updates) => {
    setOrganisations((previous) =>
      previous.map((organisation) =>
        organisation.id === id
          ? { ...organisation, ...updates }
          : organisation
      )
    );

    setSelectedOrganisation((previous) =>
      previous?.id === id ? { ...previous, ...updates } : previous
    );
  };

  const approveOrganisation = (id) => {
    updateOrganisation(id, {
      verification: "Approved (Sample)",
      accountStatus: "Active",
    });
  };

  const suspendOrganisation = (id) => {
    updateOrganisation(id, {
      accountStatus: "Suspended",
    });
  };

  const reactivateOrganisation = (id) => {
    updateOrganisation(id, {
      accountStatus: "Active",
    });
  };

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const approvedCount = organisations.filter(
    (organisation) =>
      organisation.verification === "Approved (Sample)"
  ).length;

  const pendingCount = organisations.filter(
    (organisation) => organisation.verification === "Pending"
  ).length;

  const suspendedCount = organisations.filter(
    (organisation) => organisation.accountStatus === "Suspended"
  ).length;

  const resetFilters = () => {
    setSearch("");
    setVerificationFilter("All Verification Statuses");
    setLocationFilter("All Locations");
    setCategoryFilter("All Food Categories");
  };

  return (
    <div className="recipient-organisation-management">
      <section className="organisation-stats-grid">
        <div className="organisation-stat-card">
          <span>Total Organisations</span>
          <strong>{89 + organisations.length - initialOrganisations.length}</strong>
        </div>

        <div className="organisation-stat-card">
          <span>Approved Organisations</span>
          <strong className="organisation-approved-number">
            {82 + approvedCount - 4}
          </strong>
        </div>

        <div className="organisation-stat-card">
          <span>Pending Approvals</span>
          <strong className="organisation-pending-number">
            {7 + pendingCount - 1}
          </strong>
        </div>

        <div className="organisation-stat-card">
          <span>Suspended Organisations</span>
          <strong className="organisation-suspended-number">
            {2 + suspendedCount - 1}
          </strong>
        </div>
      </section>

      <section className="organisation-table-card">
        <div className="organisation-filter-bar">
          <div className="organisation-search-field">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search organisation name..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={verificationFilter}
            onChange={(event) => setVerificationFilter(event.target.value)}
          >
            <option>Verification Status</option>
            <option>Approved (Sample)</option>
            <option>Pending</option>
          </select>

          <select
            value={locationFilter}
            onChange={(event) => setLocationFilter(event.target.value)}
          >
            <option>AllLocations</option>
            <option>Kathmandu</option>
            <option>Lalitpur</option>
            <option>Pokhara</option>
            <option>Chitwan</option>
            <option>Bhaktapur</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <option>All Food Categories</option>
            <option>Cooked Meals</option>
            <option>Bakery</option>
            <option>Fresh Produce</option>
          </select>
        </div>

        <div className="organisation-table-scroll">
          <table className="organisations-table">
            <thead>
              <tr>
                <th>Organisation Name</th>
                <th>Contact Person</th>
                <th>Location</th>
                <th>Accepted Categories</th>
                <th>Capacity</th>
                <th>Sample Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrganisations.length > 0 ? (
                filteredOrganisations.map((organisation) => (
                  <tr key={organisation.id}>
                    <td className="organisation-name-cell">
                      {organisation.name}
                    </td>
                    <td>{organisation.contactPerson}</td>
                    <td>{organisation.location}</td>
                    <td className="organisation-categories-cell">
                      {organisation.categories.join(", ")}
                    </td>
                    <td>{organisation.capacity} kg/day</td>
                    <td>
                      <span
                        className={`organisation-status ${
                          organisation.verification === "Pending"
                            ? "organisation-status-pending"
                            : "organisation-status-approved"
                        }`}
                      >
                        {organisation.verification}
                      </span>
                    </td>
                    <td>
                      {organisation.verification === "Pending" ? (
                        <button
                          className="organisation-review-btn"
                          onClick={() =>
                            setSelectedOrganisation(organisation)
                          }
                        >
                          Review & Approve
                        </button>
                      ) : (
                        <button
                          className="organisation-details-btn"
                          onClick={() =>
                            setSelectedOrganisation(organisation)
                          }
                        >
                          View Details
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="organisation-empty-state">
                    No organisations found.
                    <button onClick={resetFilters}>Clear filters</button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="organisation-table-footer">
          <span>
            Showing {filteredOrganisations.length} of{" "}
            {organisations.length} sample organisations
          </span>
          <button onClick={resetFilters}>Reset Filters</button>
        </div>
      </section>

      {selectedOrganisation && (
        <div
          className="organisation-modal-overlay"
          onClick={() => setSelectedOrganisation(null)}
        >
          <div
            className="organisation-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="organisation-modal-heading">
              <div>
                <h2>Organisation Details</h2>
                <p>Registration and recipient organisation information</p>
              </div>
              <button onClick={() => setSelectedOrganisation(null)}>
                ×
              </button>
            </div>

            <div className="organisation-detail-list">
              <div>
                <span>Organisation ID</span>
                <strong>{selectedOrganisation.id}</strong>
              </div>
              <div>
                <span>Organisation Name</span>
                <strong>{selectedOrganisation.name}</strong>
              </div>
              <div>
                <span>Contact Person</span>
                <strong>{selectedOrganisation.contactPerson}</strong>
              </div>
              <div>
                <span>Email</span>
                <strong>{selectedOrganisation.email}</strong>
              </div>
              <div>
                <span>Phone</span>
                <strong>{selectedOrganisation.phone}</strong>
              </div>
              <div>
                <span>Location</span>
                <strong>{selectedOrganisation.address}</strong>
              </div>
              <div>
                <span>Accepted Categories</span>
                <strong>{selectedOrganisation.categories.join(", ")}</strong>
              </div>
              <div>
                <span>Daily Capacity</span>
                <strong>{selectedOrganisation.capacity} kg/day</strong>
              </div>
              <div>
                <span>Registered</span>
                <strong>{formatDate(selectedOrganisation.registered)}</strong>
              </div>
              <div>
                <span>Verification Status</span>
                <strong>{selectedOrganisation.verification}</strong>
              </div>
              <div>
                <span>Account Status</span>
                <strong>{selectedOrganisation.accountStatus}</strong>
              </div>
            </div>

            <div className="organisation-modal-actions">
              {selectedOrganisation.verification === "Pending" && (
                <button
                  className="organisation-approve-btn"
                  onClick={() =>
                    approveOrganisation(selectedOrganisation.id)
                  }
                >
                  Approve Organisation
                </button>
              )}

              {selectedOrganisation.accountStatus === "Active" && (
                <button
                  className="organisation-suspend-btn"
                  onClick={() =>
                    suspendOrganisation(selectedOrganisation.id)
                  }
                >
                  Suspend Account
                </button>
              )}

              {selectedOrganisation.accountStatus === "Suspended" && (
                <button
                  className="organisation-reactivate-btn"
                  onClick={() =>
                    reactivateOrganisation(selectedOrganisation.id)
                  }
                >
                  Reactivate Account
                </button>
              )}

              <button
                className="organisation-close-btn"
                onClick={() => setSelectedOrganisation(null)}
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

export default RecipientOrganisationManagement;
