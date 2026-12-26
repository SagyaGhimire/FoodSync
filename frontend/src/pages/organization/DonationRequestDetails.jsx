
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './DonationRequestDetails.css'

const restaurantDetails = {
  'DON-2415': {
    distance: '1.2 km from Aashish Foundation',
    contactPerson: 'Aarav Shrestha',
    phone: '+977-1-4421890',
    email: 'aarav@himalayanhearth.np',
    address: 'Durbar Marg, Ward 1, Kathmandu',
    coordinates: '27.7116° N, 85.3174° E',
    description:
      'Freshly prepared steamed basmati rice, yellow lentil dal, and seasonal roasted vegetables packed in food-grade stainless steel trays.',
    notes:
      'Kept warm at 65°C in kitchen holding cabinet. Please bring insulated containers for collection at the back service entrance.',
    requestTime: '11 Dec 2026, 13:10',
    donationTime: '11 Dec 2026, 13:05',
    expiryTime: '22:30',
    deadlineTime: '20:30',
    portions: '~37 meal portions',
  },
  'DON-2414': {
    distance: 'Approx. 8.5 km from Aashish Foundation',
    contactPerson: 'Suman Maharjan',
    phone: '+977-1-6612345',
    email: 'contact@bhaktapurclayoven.np',
    address: 'Taumadhi Square, Bhaktapur',
    coordinates: '27.6729° N, 85.4278° E',
    description:
      'Freshly prepared wholemeal bread and assorted bakery pastries, packed carefully for collection.',
    notes:
      'Stored in clean food-grade packaging. Please collect before the expiry time.',
    requestTime: '11 Dec 2026, 13:10',
    donationTime: '11 Dec 2026, 13:05',
    expiryTime: '23:00',
    deadlineTime: '21:00',
    portions: '~22 meal portions',
  },
  'DON-2412': {
    distance: 'Approx. 5 km from Aashish Foundation',
    contactPerson: 'Nisha Shrestha',
    phone: '+977-1-5523456',
    email: 'info@patancourtyard.np',
    address: 'Jhamsikhel, Lalitpur',
    coordinates: '27.6766° N, 85.3150° E',
    description:
      'Fresh leafy greens and seasonal tomatoes, sorted and packed for redistribution.',
    notes: 'Vegetables are stored in refrigerated conditions.',
    requestTime: '11 Dec 2026, 13:10',
    donationTime: '11 Dec 2026, 13:05',
    expiryTime: '23:00',
    deadlineTime: '19:30',
    portions: '~24 meal portions',
  },
  'DON-2408': {
    distance: '1.2 km from Aashish Foundation',
    contactPerson: 'Aarav Shrestha',
    phone: '+977-1-4421890',
    email: 'aarav@himalayanhearth.np',
    address: 'Durbar Marg, Ward 1, Kathmandu',
    coordinates: '27.7116° N, 85.3174° E',
    description:
      'Freshly prepared steamed momo and soup, packed in food-safe containers.',
    notes:
      'Food was prepared fresh and collected by the recipient organisation.',
    requestTime: '10 Dec 2026, 13:10',
    donationTime: '10 Dec 2026, 13:05',
    expiryTime: '22:00',
    deadlineTime: '20:00',
    portions: '~31 meal portions',
  },
  'DON-2404': {
    distance: 'Approx. 145 km from Aashish Foundation',
    contactPerson: 'Ramesh Adhikari',
    phone: '+977-56-520123',
    email: 'info@narayanispice.np',
    address: 'Narayangarh, Chitwan',
    coordinates: '27.6833° N, 84.4333° E',
    description:
      'Packaged dry lentils and rice, sealed in food-grade packaging.',
    notes: 'Stored in a dry and clean storage area.',
    requestTime: '09 Dec 2026, 19:00',
    donationTime: '09 Dec 2026, 18:50',
    expiryTime: '15 Dec 2026',
    deadlineTime: '19:00',
    portions: '~40 meal portions',
  },
}

function DonationRequestDetails() {
  const navigate = useNavigate()
  const location = useLocation()

  const originalRequest = location.state?.request

  const [request, setRequest] = useState(originalRequest)

  const restaurant = request
    ? restaurantDetails[request.id] || restaurantDetails['DON-2415']
    : null

  const handleStatusUpdate = (newStatus) => {
    const updatedRequest = {
      ...request,
      status: newStatus,
    }

    setRequest(updatedRequest)

    navigate('/organization/donation-requests', {
      state: { updatedRequest },
    })
  }

  if (!request) {
    return (
      <div className="donation-details-not-found">
        <h2>Donation request not found</h2>
        <p>
          Please return to the donation requests page and select a donation
          request to view its details.
        </p>
        <button
          onClick={() => navigate('/organization/donation-requests')}
        >
          Back to Donation Requests
        </button>
      </div>
    )
  }

  const isPending = request.status === 'Pending'

  const timeline = [
    {
      title: 'Restaurant creates donation',
      description: `${request.restaurant} confirmed ${request.quantity} surplus · ${restaurant.donationTime}`,
      completed: true,
    },
    {
      title: 'Donation request sent to Aashish Foundation',
      description: `Matched by food type, capacity, and distance · ${restaurant.requestTime}`,
      completed: true,
    },
    {
      title: 'Aashish Foundation reviews the request',
      description:
        request.status === 'Pending'
          ? 'In progress — awaiting organisation decision'
          : 'Organisation review completed',
      completed: request.status !== 'Pending',
    },
    {
      title: 'Organisation accepts or rejects the request',
      description:
        request.status === 'Pending'
          ? 'Pending decision'
          : `Request ${request.status.toLowerCase()}`,
      completed: request.status !== 'Pending',
    },
    {
      title: 'Donation marked as completed',
      description:
        request.status === 'Completed'
          ? 'Food is successfully received by Aashish Foundation'
          : 'Recorded once food is successfully received by Aashish Foundation',
      completed: request.status === 'Completed',
    },
  ]

  return (
    <div className="donation-details-page">

      <div className="donation-details-topbar">
        <div className="details-topbar-left">

          <button
            className="details-back-button"
            onClick={() => navigate('/organization/donation-requests')}
          >
            <span>←</span>
            Back to Donation Requests
          </button>

          <div className="details-title-group">
            <div className="details-title-line">
              <h1>{request.id}</h1>

              <span
                className={`request-status ${request.status.toLowerCase()}`}
              >
                {request.status}
              </span>
            </div>

            <p>
              Request created on {request.requestDate} at{' '}
              {restaurant.requestTime.split(', ')[1]} · Sample Data (Nepal)
            </p>
          </div>

        </div>

        {isPending && (
          <div className="details-topbar-actions">

            <button
              className="details-reject-button"
              onClick={() => handleStatusUpdate('Rejected')}
            >
              Reject Donation
            </button>

            <button
              className="details-accept-button"
              onClick={() => handleStatusUpdate('Accepted')}
            >
              Accept Donation
            </button>

          </div>
        )}
      </div>

      <div className="donation-details-content">

        <section className="details-food-card">

          <div className="details-card-heading">
            <h2>Food Information</h2>

            <span className="details-category-tag">
              {request.category}
            </span>
          </div>

          <div className="food-information-grid">

            <div className="details-field">
              <span>Food Item Name</span>
              <strong>{request.food}</strong>
            </div>

            <div className="details-field">
              <span>Quantity Available</span>
              <strong>
                {request.quantity} ({restaurant.portions})
              </strong>
            </div>

            <div className="details-field">
              <span>Expiry Date</span>
              <strong>
                {request.expiry}, {restaurant.expiryTime}
              </strong>
            </div>

            <div className="details-field">
              <span>Collection Deadline</span>
              <strong>
                {request.requestDate}, {restaurant.deadlineTime}
              </strong>
            </div>

            <div className="details-field food-description">
              <span>Food Description</span>
              <p>{restaurant.description}</p>
            </div>

          </div>

          <div className="restaurant-notes">
            <span>Additional Restaurant Notes</span>
            <p>{restaurant.notes}</p>
          </div>

        </section>

        <section className="details-restaurant-card">

          <div className="restaurant-card-heading">

            <div className="restaurant-icon">
              ▣
            </div>

            <div>
              <h2>{request.restaurant}</h2>
              <p>{restaurant.distance}</p>
            </div>

          </div>

          <div className="restaurant-contact-details">

            <div>
              <span>Contact Person</span>
              <strong>{restaurant.contactPerson}</strong>
            </div>

            <div>
              <span>Contact Number</span>
              <strong>{restaurant.phone}</strong>
            </div>

            <div>
              <span>Email</span>
              <strong>{restaurant.email}</strong>
            </div>

            <div>
              <span>Restaurant Address</span>
              <strong>{restaurant.address}</strong>
            </div>

            <div>
              <span>Location Coordinates</span>
              <strong>{restaurant.coordinates}</strong>
            </div>

          </div>

        </section>

        <section className="details-donation-info-card">

          <h2>Donation Information</h2>

          <div className="donation-info-grid">

            <div className="details-field">
              <span>Donation ID</span>
              <strong>{request.id}</strong>
            </div>

            <div className="details-field">
              <span>Current Status</span>
              <strong
                className={`details-status-text ${request.status.toLowerCase()}`}
              >
                {request.status}
              </strong>
            </div>

            <div className="details-field">
              <span>Request Date</span>
              <strong>{request.requestDate}</strong>
            </div>

            <div className="details-field">
              <span>Quantity Offered</span>
              <strong>{request.quantity}</strong>
            </div>

            <div className="details-field">
              <span>Last Updated</span>
              <strong>{restaurant.requestTime}</strong>
            </div>

          </div>

        </section>

        <section className="details-timeline-card">

          <h2>Donation Timeline</h2>

          <div className="donation-timeline">

            {timeline.map((item, index) => (
              <div className="timeline-item" key={item.title}>

                <div
                  className={`timeline-marker ${
                    item.completed ? 'completed' : ''
                  }`}
                >
                  {item.completed ? '✓' : index + 1}
                </div>

                <div className="timeline-content">
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>

              </div>
            ))}

          </div>

        </section>

      </div>
    </div>
  )
}

export default DonationRequestDetails
