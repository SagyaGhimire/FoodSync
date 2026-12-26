
import { useMemo, useState } from 'react'
import './ReceivedDonations.css'

const initialDonations = [
  {
    id: 'DON-2412',
    restaurant: 'Patan Courtyard Bistro',
    location: 'Jhamsikhel, Lalitpur',
    food: 'Fresh Leafy Greens & Tomatoes',
    category: 'Vegetables',
    quantity: '12.0 kg',
    acceptedDate: '11 Dec 2026',
    completionDate: '—',
    status: 'Accepted',
    contactPerson: 'Nisha Shrestha',
    phone: '+977-1-5523456',
    email: 'info@patancourtyard.np',
    notes: 'Fresh vegetables stored under refrigerated conditions.',
  },
  {
    id: 'DON-2408',
    restaurant: 'Himalayan Hearth Kitchen',
    location: 'Durbar Marg, Kathmandu',
    food: 'Steamed Momo & Soup',
    category: 'Cooked Meals',
    quantity: '15.5 kg',
    acceptedDate: '10 Dec 2026',
    completionDate: '10 Dec 2026',
    status: 'Completed',
    contactPerson: 'Aarav Shrestha',
    phone: '+977-1-4421890',
    email: 'aarav@himalayanhearth.np',
    notes: 'Food was collected in insulated containers.',
  },
  {
    id: 'DON-2403',
    restaurant: 'Bhaktapur Clay Oven',
    location: 'Taumadhi Square, Bhaktapur',
    food: 'Multigrain Loaves & Rolls',
    category: 'Bakery Items',
    quantity: '14.0 kg',
    acceptedDate: '09 Dec 2026',
    completionDate: '09 Dec 2026',
    status: 'Completed',
    contactPerson: 'Suman Maharjan',
    phone: '+977-1-6612345',
    email: 'contact@bhaktapurclayoven.np',
    notes: 'Bakery items were packed in clean food-grade packaging.',
  },
  {
    id: 'DON-2399',
    restaurant: 'Lakeside Harvest Cafe',
    location: 'Lakeside, Pokhara',
    food: 'Seasonal Citrus & Apples',
    category: 'Fruits',
    quantity: '16.5 kg',
    acceptedDate: '08 Dec 2026',
    completionDate: '08 Dec 2026',
    status: 'Completed',
    contactPerson: 'Prakriti Gurung',
    phone: '+977-61-455678',
    email: 'hello@lakesideharvest.np',
    notes: 'Fresh fruits sorted and packed for collection.',
  },
]

const summaryCards = [
  {
    title: 'Total Accepted Donations',
    value: '110',
    description: 'Donations approved by the organisation',
    color: 'plum',
  },
  {
    title: 'Completed Donations',
    value: '104',
    description: 'Successfully received donations',
    color: 'sage',
  },
  {
    title: 'Total Food Received',
    value: '1,482.5 kg',
    description: 'Total food received so far',
    color: 'honey',
  },
  {
    title: 'Awaiting Completion',
    value: '6',
    description: 'Accepted donations awaiting receipt',
    color: 'blue',
  },
]

function ReceivedDonations() {
  const [donations, setDonations] = useState(initialDonations)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [status, setStatus] = useState('All Statuses')
  const [date, setDate] = useState('')
  const [selectedDonation, setSelectedDonation] = useState(null)

  const filteredDonations = useMemo(() => {
    return donations.filter((donation) => {
      const searchValue = search.toLowerCase()

      const searchMatch =
        donation.id.toLowerCase().includes(searchValue) ||
        donation.restaurant.toLowerCase().includes(searchValue)

      const categoryMatch =
        category === 'All Categories' ||
        donation.category === category

      const statusMatch =
        status === 'All Statuses' ||
        donation.status === status

      const dateMatch =
        !date ||
        donation.acceptedDate ===
          new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })

      return searchMatch && categoryMatch && statusMatch && dateMatch
    })
  }, [donations, search, category, status, date])

  const confirmReceipt = (donation) => {
    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

    const updatedDonation = {
      ...donation,
      status: 'Completed',
      completionDate: today,
    }

    setDonations((previous) =>
      previous.map((item) =>
        item.id === donation.id ? updatedDonation : item
      )
    )

    setSelectedDonation(updatedDonation)
  }

  const completedCount = donations.filter(
    (donation) => donation.status === 'Completed'
  ).length

  const awaitingCount = donations.filter(
    (donation) => donation.status === 'Accepted'
  ).length

  const totalFoodReceived = donations
    .filter((donation) => donation.status === 'Completed')
    .reduce((total, donation) => {
      return total + Number.parseFloat(donation.quantity)
    }, 0)

  const dynamicSummary = [
    summaryCards[0],
    {
      ...summaryCards[1],
      value: String(104 + completedCount - 3),
    },
    {
      ...summaryCards[2],
      value: `${(1482.5 + totalFoodReceived - 46).toLocaleString('en-US', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })} kg`,
    },
    {
      ...summaryCards[3],
      value: String(Math.max(0, 6 - (awaitingCount - 1))),
    },
  ]

  return (
    <div className="received-donations-page">

      <div className="received-page-heading">
        <div>
          <div className="received-breadcrumb">
            <span>Aashish Foundation</span>
            <span>/</span>
            <strong>Received Donations</strong>
          </div>
          <h1>Received Donations</h1>
        </div>

        <div className="received-page-user">
          <button className="received-notification-button" aria-label="Notifications">
            ♧
            <span>3</span>
          </button>
          <div className="received-user-name">Nirajan Thapa</div>
        </div>
      </div>

      <div className="received-page-content">

        <div className="received-page-intro">
          View and monitor food donations accepted by Aashish Foundation.
          Accepted donations remain separate until receipt is recorded.
          <span> (Sample Data – Nepal)</span>
        </div>

        <section className="received-summary-grid">
          {dynamicSummary.map((card) => (
            <div className="received-summary-card" key={card.title}>
              <span>{card.title}</span>
              <strong className={card.color}>{card.value}</strong>
              <small>{card.description}</small>
            </div>
          ))}
        </section>

        <section className="received-table-card">

          <div className="received-filter-bar">

            <div className="received-search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search by donation ID or restaurant..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option>All Categories</option>
              <option>Cooked Meals</option>
              <option>Bakery Items</option>
              <option>Vegetables</option>
              <option>Fruits</option>
              <option>Packaged Food</option>
            </select>

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option>All Statuses</option>
              <option>Accepted</option>
              <option>Completed</option>
            </select>

            <input
              className="received-date-filter"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />

          </div>

          <div className="received-table-wrapper">
            <table className="received-table">

              <thead>
                <tr>
                  <th>Donation ID</th>
                  <th>Restaurant Name</th>
                  <th>Food Item</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Accepted Date</th>
                  <th>Completion Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDonations.map((donation) => (
                  <tr key={donation.id}>

                    <td className="received-donation-id">
                      {donation.id}
                    </td>

                    <td className="received-restaurant-name">
                      {donation.restaurant}
                    </td>

                    <td>{donation.food}</td>
                    <td>{donation.category}</td>
                    <td>{donation.quantity}</td>
                    <td>{donation.acceptedDate}</td>
                    <td>{donation.completionDate}</td>

                    <td>
                      <span
                        className={`received-status ${donation.status.toLowerCase()}`}
                      >
                        {donation.status}
                      </span>
                    </td>

                    <td>
                      <div className="received-actions">

                        <button
                          className="received-view-button"
                          onClick={() => setSelectedDonation(donation)}
                        >
                          View Details
                        </button>

                        {donation.status === 'Accepted' && (
                          <button
                            className="received-confirm-button"
                            onClick={() => confirmReceipt(donation)}
                          >
                            Confirm Receipt
                          </button>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}

                {filteredDonations.length === 0 && (
                  <tr>
                    <td colSpan="9" className="received-empty-state">
                      No received donations match your search.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          <div className="received-table-footer">
            Showing {filteredDonations.length} of {donations.length} sample donations
          </div>

        </section>
      </div>

      {selectedDonation && (
        <div
          className="received-modal-overlay"
          onClick={() => setSelectedDonation(null)}
        >
          <div
            className="received-details-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="received-modal-heading">
              <div>
                <span>Donation Details</span>
                <h2>{selectedDonation.id}</h2>
              </div>

              <button
                onClick={() => setSelectedDonation(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div className="received-modal-status">
              <span>Current Status</span>
              <span className={`received-status ${selectedDonation.status.toLowerCase()}`}>
                {selectedDonation.status}
              </span>
            </div>

            <div className="received-modal-grid">
              <div>
                <span>Restaurant</span>
                <strong>{selectedDonation.restaurant}</strong>
              </div>

              <div>
                <span>Restaurant Location</span>
                <strong>{selectedDonation.location}</strong>
              </div>

              <div>
                <span>Food Item</span>
                <strong>{selectedDonation.food}</strong>
              </div>

              <div>
                <span>Category</span>
                <strong>{selectedDonation.category}</strong>
              </div>

              <div>
                <span>Quantity</span>
                <strong>{selectedDonation.quantity}</strong>
              </div>

              <div>
                <span>Accepted Date</span>
                <strong>{selectedDonation.acceptedDate}</strong>
              </div>

              <div>
                <span>Completion Date</span>
                <strong>{selectedDonation.completionDate}</strong>
              </div>

              <div>
                <span>Contact Person</span>
                <strong>{selectedDonation.contactPerson}</strong>
              </div>

              <div>
                <span>Contact Number</span>
                <strong>{selectedDonation.phone}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{selectedDonation.email}</strong>
              </div>
            </div>

            <div className="received-modal-notes">
              <span>Restaurant Notes</span>
              <p>{selectedDonation.notes}</p>
            </div>

            {selectedDonation.status === 'Accepted' && (
              <div className="received-modal-actions">
                <button
                  className="received-confirm-button"
                  onClick={() => confirmReceipt(selectedDonation)}
                >
                  Confirm Receipt
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  )
}

export default ReceivedDonations
