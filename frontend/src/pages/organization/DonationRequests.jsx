
import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './DonationRequests.css'

const initialRequests = [
  {
    id: 'DON-2415',
    restaurant: 'Himalayan Hearth Kitchen',
    location: 'Durbar Marg, Kathmandu',
    food: 'Dal Bhat & Roasted Vegetables',
    category: 'Cooked Meals',
    quantity: '18.5 kg',
    expiry: '11 Dec 2026',
    deadline: 'Today, 20:30',
    requestDate: '11 Dec 2026',
    status: 'Pending',
  },
  {
    id: 'DON-2414',
    restaurant: 'Bhaktapur Clay Oven',
    location: 'Taumadhi Square, Bhaktapur',
    food: 'Wholemeal Bread & Pastries',
    category: 'Bakery Items',
    quantity: '11.0 kg',
    expiry: '12 Dec 2026',
    deadline: 'Today, 21:00',
    requestDate: '11 Dec 2026',
    status: 'Pending',
  },
  {
    id: 'DON-2412',
    restaurant: 'Patan Courtyard Bistro',
    location: 'Jhamsikhel, Lalitpur',
    food: 'Fresh Leafy Greens & Tomatoes',
    category: 'Vegetables',
    quantity: '12.0 kg',
    expiry: '12 Dec 2026',
    deadline: '11 Dec, 19:30',
    requestDate: '11 Dec 2026',
    status: 'Accepted',
  },
  {
    id: 'DON-2408',
    restaurant: 'Himalayan Hearth Kitchen',
    location: 'Durbar Marg, Kathmandu',
    food: 'Steamed Momo & Soup',
    category: 'Cooked Meals',
    quantity: '15.5 kg',
    expiry: '10 Dec 2026',
    deadline: '10 Dec, 20:00',
    requestDate: '10 Dec 2026',
    status: 'Completed',
  },
  {
    id: 'DON-2404',
    restaurant: 'Narayani Spice Kitchen',
    location: 'Narayangarh, Chitwan',
    food: 'Packaged Dry Lentils & Rice',
    category: 'Packaged Food',
    quantity: '20.0 kg',
    expiry: '15 Dec 2026',
    deadline: '09 Dec, 19:00',
    requestDate: '09 Dec 2026',
    status: 'Rejected',
  },
]

const summaryCards = [
  {
    title: 'Total Requests',
    value: '128',
    description: 'All received donation requests',
  },
  {
    title: 'Pending Requests',
    value: '4',
    description: 'Awaiting organisation review',
  },
  {
    title: 'Accepted Requests',
    value: '110',
    description: 'Approved for collection',
  },
  {
    title: 'Rejected Requests',
    value: '14',
    description: 'Requests not approved',
  },
]

function DonationRequests() {
  const location = useLocation()
  const navigate = useNavigate()

  const [requests, setRequests] = useState(initialRequests)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [status, setStatus] = useState('All Statuses')
  const [date, setDate] = useState('')
  const [sort, setSort] = useState('Newest First')
  const [currentPage, setCurrentPage] = useState(1)

  // Receive status updates from the donation details page
  useEffect(() => {
    const updatedRequest = location.state?.updatedRequest

    if (updatedRequest) {
      setRequests((previous) =>
        previous.map((request) =>
          request.id === updatedRequest.id
            ? updatedRequest
            : request
        )
      )

      navigate(location.pathname, {
        replace: true,
        state: null,
      })
    }
  }, [location.state, location.pathname, navigate])

  const filteredRequests = useMemo(() => {
    let result = requests.filter((request) => {
      const searchMatch =
        request.id.toLowerCase().includes(search.toLowerCase()) ||
        request.restaurant.toLowerCase().includes(search.toLowerCase())

      const categoryMatch =
        category === 'All Categories' ||
        request.category === category

      const statusMatch =
        status === 'All Statuses' ||
        request.status === status

      const dateMatch =
        !date ||
        request.requestDate ===
          new Date(date + 'T00:00:00').toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })

      return (
        searchMatch &&
        categoryMatch &&
        statusMatch &&
        dateMatch
      )
    })

    result = [...result].sort((a, b) => {
      const first = Number(a.id.replace('DON-', ''))
      const second = Number(b.id.replace('DON-', ''))

      return sort === 'Newest First'
        ? second - first
        : first - second
    })

    return result
  }, [requests, search, category, status, date, sort])

  const pageSize = 5

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRequests.length / pageSize)
  )

  const visibleRequests = filteredRequests.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const updateStatus = (id, newStatus) => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id
          ? { ...request, status: newStatus }
          : request
      )
    )
  }

  const openRequestDetails = (request) => {
    navigate(`/organization/donation-requests/${request.id}`, {
      state: { request },
    })
  }

  const resetPage = () => {
    setCurrentPage(1)
  }

  return (
    <div className="donation-requests-page">

      <div className="donation-page-intro">
        <p>
          Review and manage surplus food donation requests from restaurants.
          <span> (Sample Data – Nepal)</span>
        </p>
      </div>

      <section className="request-summary-grid">
        {summaryCards.map((card) => (
          <div className="request-summary-card" key={card.title}>
            <span>{card.title}</span>
            <strong>{card.value}</strong>
            <small>{card.description}</small>
          </div>
        ))}
      </section>

      <section className="requests-table-card">

        <div className="requests-filter-bar">

          <div className="request-search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search by restaurant name or donation ID..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                resetPage()
              }}
            />
          </div>

          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value)
              resetPage()
            }}
          >
            <option>All Categories</option>
            <option>Cooked Meals</option>
            <option>Bakery Items</option>
            <option>Vegetables</option>
            <option>Packaged Food</option>
          </select>

          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value)
              resetPage()
            }}
          >
            <option>All Statuses</option>
            <option>Pending</option>
            <option>Accepted</option>
            <option>Completed</option>
            <option>Rejected</option>
          </select>

          <input
            className="request-date-filter"
            type="date"
            value={date}
            onChange={(event) => {
              setDate(event.target.value)
              resetPage()
            }}
          />

          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value)
              resetPage()
            }}
          >
            <option>Newest First</option>
            <option>Oldest First</option>
          </select>

        </div>

        <div className="requests-table-wrapper">

          <table className="requests-table">

            <thead>
              <tr>
                <th>Donation ID</th>
                <th>Restaurant Name</th>
                <th>Location</th>
                <th>Food Item</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Expiry Date</th>
                <th>Collection Deadline</th>
                <th>Request Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {visibleRequests.map((request) => (
                <tr key={request.id}>

                  <td>{request.id}</td>

                  <td className="request-restaurant-name">
                    {request.restaurant}
                  </td>

                  <td>{request.location}</td>
                  <td>{request.food}</td>
                  <td>{request.category}</td>
                  <td>{request.quantity}</td>
                  <td>{request.expiry}</td>
                  <td>{request.deadline}</td>
                  <td>{request.requestDate}</td>

                  <td>
                    <span
                      className={`request-status ${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td>
                    <div className="request-actions">

                      <button
                        className="request-view-button"
                        onClick={() => openRequestDetails(request)}
                      >
                        View Details
                      </button>

                      {request.status === 'Pending' && (
                        <>
                          <button
                            className="request-accept-button"
                            onClick={() =>
                              updateStatus(request.id, 'Accepted')
                            }
                          >
                            Accept
                          </button>

                          <button
                            className="request-reject-button"
                            onClick={() =>
                              updateStatus(request.id, 'Rejected')
                            }
                          >
                            Reject
                          </button>
                        </>
                      )}

                    </div>
                  </td>

                </tr>
              ))}

              {visibleRequests.length === 0 && (
                <tr>
                  <td colSpan="11" className="requests-empty-state">
                    No donation requests match your search.
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>

        <div className="requests-table-footer">

          <span>
            Showing{' '}
            {filteredRequests.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {'–'}
            {Math.min(
              currentPage * pageSize,
              filteredRequests.length
            )}
            {' '}of {filteredRequests.length} sample requests
          </span>

          <div className="request-pagination">

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                className={
                  currentPage === index + 1 ? 'selected' : ''
                }
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
            >
              Next
            </button>

          </div>
        </div>

      </section>
    </div>
  )
}

export default DonationRequests
