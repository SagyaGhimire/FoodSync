
import { useNavigate } from "react-router-dom";
import "./OrganizationDashboard.css";

const stats = [
  {
    title: "Total Requests",
    value: "128",
    description: "Total donation requests received",
    icon: "▣",
    color: "blue",
  },
  {
    title: "Pending Requests",
    value: "4",
    description: "Awaiting food bank response",
    icon: "⌛",
    color: "yellow",
  },
  {
    title: "Accepted Donations",
    value: "6",
    description: "Accepted and awaiting collection",
    icon: "♧",
    color: "blue",
  },
  {
    title: "Completed Donations",
    value: "104",
    description: "Successfully received donations",
    icon: "✓",
    color: "green",
  },
  {
    title: "Total Food Received",
    value: "1,482.5 kg",
    description: "Collected from food donors",
    icon: "▰",
    color: "purple",
  },
  {
    title: "Available Receiving Capacity",
    value: "52.0 / 90 kg",
    description: "58% of daily capacity available",
    icon: "▥",
    color: "pink",
  },
];

const donationRequests = [
  {
    id: "DON-2415",
    restaurant: "Himalayan Hearth Kitchen",
    food: "Dal Bhat & Seasonal Vegetable",
    quantity: "18.5 kg",
    deadline: "11 Dec 2030, 21:00",
    status: "Pending",
  },
  {
    id: "DON-2412",
    restaurant: "Himalayan Hearth Kitchen",
    food: "Wholegrain Bread & Rolls",
    quantity: "12.0 kg",
    deadline: "11 Dec 2030, 20:30",
    status: "Pending",
  },
  {
    id: "DON-2409",
    restaurant: "Patan Courtyard Bistro",
    food: "Veg Pulao & Lentil Curry",
    quantity: "19.0 kg",
    deadline: "10 Dec 2030, 21:30",
    status: "Accepted",
  },
  {
    id: "DON-2407",
    restaurant: "Lakeside Harvest Cafe",
    food: "Fresh Mixed Salad Greens",
    quantity: "9.5 kg",
    deadline: "10 Dec 2030, 19:00",
    status: "Completed",
  },
];

const activities = [
  {
    title: "New donation request received",
    description:
      "DON-2418 from Himalayan Hearth Kitchen for 12.5 kg of rice.",
    date: "11 Dec 2030 · 15:20",
    color: "green",
  },
  {
    title: "Donation accepted",
    description:
      "Accepted DON-2412 from Himalayan Hearth Kitchen.",
    date: "11 Dec 2030 · 13:50",
    color: "blue",
  },
  {
    title: "Food collection completed",
    description:
      "Received 19.0 kg from Patan Courtyard Bistro.",
    date: "10 Dec 2030 · 20:30",
    color: "green",
  },
  {
    title: "New food requirement updated",
    description:
      "Added a requirement for fresh vegetables.",
    date: "10 Dec 2030 · 16:40",
    color: "yellow",
  },
  {
    title: "Donation rejected",
    description:
      "Rejected a donation due to unavailable receiving capacity.",
    date: "09 Dec 2030 · 14:00",
    color: "red",
  },
];

function DonationActivityChart() {
  return (
    <svg
      className="organization-chart-svg"
      viewBox="0 0 420 175"
      role="img"
      aria-label="Donation requests and completed donations over the last seven days"
    >
      <g className="chart-grid">
        <line x1="42" y1="25" x2="400" y2="25" />
        <line x1="42" y1="65" x2="400" y2="65" />
        <line x1="42" y1="105" x2="400" y2="105" />
        <line x1="42" y1="145" x2="400" y2="145" />
      </g>

      <polyline
        className="chart-line chart-line-blue"
        points="45,112 100,98 155,105 210,78 265,85 320,62 375,52"
      />
      <polyline
        className="chart-line chart-line-green"
        points="45,125 100,115 155,120 210,94 265,102 320,78 375,68"
      />

      <g className="chart-dots chart-dots-blue">
        <circle cx="45" cy="112" r="3" />
        <circle cx="100" cy="98" r="3" />
        <circle cx="155" cy="105" r="3" />
        <circle cx="210" cy="78" r="3" />
        <circle cx="265" cy="85" r="3" />
        <circle cx="320" cy="62" r="3" />
        <circle cx="375" cy="52" r="3" />
      </g>

      <g className="chart-dots chart-dots-green">
        <circle cx="45" cy="125" r="3" />
        <circle cx="100" cy="115" r="3" />
        <circle cx="155" cy="120" r="3" />
        <circle cx="210" cy="94" r="3" />
        <circle cx="265" cy="102" r="3" />
        <circle cx="320" cy="78" r="3" />
        <circle cx="375" cy="68" r="3" />
      </g>

      <g className="chart-labels">
        <text x="45" y="165">05 Dec</text>
        <text x="100" y="165">06 Dec</text>
        <text x="155" y="165">07 Dec</text>
        <text x="210" y="165">08 Dec</text>
        <text x="265" y="165">09 Dec</text>
        <text x="320" y="165">10 Dec</text>
        <text x="375" y="165">11 Dec</text>
      </g>
    </svg>
  );
}

function FoodCategoryChart() {
  return (
    <div className="food-category-content">
      <div className="food-donut">
        <div className="food-donut-center">
          <strong>1,482 kg</strong>
          <span>Total received</span>
        </div>
      </div>

      <div className="food-category-legend">
        <div>
          <span className="legend-dot category-one" />
          <span>Cooked Meals</span>
          <strong>40%</strong>
        </div>
        <div>
          <span className="legend-dot category-two" />
          <span>Vegetables</span>
          <strong>22%</strong>
        </div>
        <div>
          <span className="legend-dot category-three" />
          <span>Bakery Items</span>
          <strong>20%</strong>
        </div>
        <div>
          <span className="legend-dot category-four" />
          <span>Fruits</span>
          <strong>12%</strong>
        </div>
        <div>
          <span className="legend-dot category-five" />
          <span>Packaged Food</span>
          <strong>6%</strong>
        </div>
      </div>
    </div>
  );
}

function DonationStatusChart() {
  return (
    <div className="donation-status-content">
      <div className="status-donut">
        <div className="status-donut-center">
          <strong>128</strong>
          <span>Requests</span>
        </div>
      </div>

      <div className="status-legend">
        <div>
          <span className="legend-dot status-completed" />
          <span>Completed</span>
          <strong>104</strong>
        </div>
        <div>
          <span className="legend-dot status-accepted" />
          <span>Accepted</span>
          <strong>6</strong>
        </div>
        <div>
          <span className="legend-dot status-pending" />
          <span>Pending</span>
          <strong>4</strong>
        </div>
        <div>
          <span className="legend-dot status-rejected" />
          <span>Rejected</span>
          <strong>14</strong>
        </div>
      </div>
    </div>
  );
}

function MonthlyFoodChart() {
  const months = [
    { month: "Jul", height: 35 },
    { month: "Aug", height: 44 },
    { month: "Sep", height: 49 },
    { month: "Oct", height: 57 },
    { month: "Nov", height: 65 },
    { month: "Dec", height: 72 },
  ];

  return (
    <div className="monthly-food-chart">
      {months.map((item, index) => (
        <div className="monthly-food-column" key={item.month}>
          <div
            className={`monthly-food-bar ${index === 5 ? "current-month" : ""}`}
            style={{ height: `${item.height}px` }}
          />
          <span>{item.month}</span>
        </div>
      ))}
    </div>
  );
}

function OrganizationDashboard() {
  const navigate = useNavigate();

  return (
    <div className="organization-dashboard">
      <section className="organization-welcome-card">
        <div className="welcome-icon">A</div>

        <div className="organization-welcome-main">
          <div className="organization-welcome-heading">
            <div>
              <h1>
                Welcome back,
                <br />
                Aashish Foundation
              </h1>
              <p>
                Manage your food donation requests and track the food your
                organisation receives. Stay connected with nearby restaurants
                and help reduce food waste.
              </p>
            </div>
          </div>

          <div className="organization-quick-actions">
            <button
              className="organization-primary-action"
              onClick={() => navigate("/organization/requests")}
            >
              ♧ View Donation Requests
            </button>

            <button
              className="organization-secondary-action"
              onClick={() => navigate("/organization/requirements")}
            >
              ✎ Update Food Requirements
            </button>

            <button
              className="organization-secondary-action"
              onClick={() => navigate("/organization/capacity")}
            >
              ▣ Update Capacity
            </button>

            <button
              className="organization-secondary-action"
              onClick={() => navigate("/organization/donations")}
            >
              ✓ View Received Donations
            </button>
          </div>
        </div>

        <div className="organization-welcome-details">
          <div>
            <span>Organisation Name</span>
            <strong>Aashish Foundation</strong>
          </div>
          <div>
            <span>President / Owner</span>
            <strong>Anup Shrestha</strong>
          </div>
          <div>
            <span>Logged-in Representative</span>
            <strong>Nirajan Thapa</strong>
          </div>
          <div>
            <span>Location</span>
            <strong>Lazimpat, Ward 2, Kathmandu</strong>
          </div>
        </div>
      </section>

      <section className="organization-stats-grid">
        {stats.map((stat) => (
          <article className="organization-stat-card" key={stat.title}>
            <div className="organization-stat-top">
              <span>{stat.title}</span>
              <span className={`organization-stat-icon ${stat.color}`}>
                {stat.icon}
              </span>
            </div>
            <strong className="organization-stat-value">{stat.value}</strong>
            <p>{stat.description}</p>
          </article>
        ))}
      </section>

      <section className="organization-chart-grid">
        <article className="organization-dashboard-card activity-chart-card">
          <div className="organization-card-heading">
            <div>
              <h2>Donation Activity (Last 7 Days)</h2>
              <p>Incoming requests and completed donations</p>
            </div>
            <div className="chart-legend-inline">
              <span>
                <i className="legend-dot category-two" />
                Requests
              </span>
              <span>
                <i className="legend-dot category-one" />
                Completed
              </span>
            </div>
          </div>
          <DonationActivityChart />
        </article>

        <article className="organization-dashboard-card food-category-card">
          <div className="organization-card-heading">
            <h2>Food Received by Category</h2>
          </div>
          <FoodCategoryChart />
        </article>
      </section>

      <section className="organization-chart-grid lower-chart-grid">
        <article className="organization-dashboard-card status-chart-card">
          <div className="organization-card-heading">
            <h2>Donation Status Distribution</h2>
          </div>
          <DonationStatusChart />
        </article>

        <article className="organization-dashboard-card monthly-chart-card">
          <div className="organization-card-heading">
            <h2>Monthly Food Received (kg)</h2>
            <span>Jul – Dec 2030</span>
          </div>
          <MonthlyFoodChart />
        </article>
      </section>

      <section className="organization-bottom-grid">
        <article className="organization-dashboard-card recent-requests-card">
          <div className="organization-card-heading">
            <h2>Recent Donation Requests</h2>
            <button
              onClick={() => navigate("/organization/requests")}
              className="organization-view-all"
            >
              View All Requests
            </button>
          </div>

          <div className="organization-table-wrapper">
            <table className="organization-requests-table">
              <thead>
                <tr>
                  <th>Donation ID</th>
                  <th>Restaurant Name</th>
                  <th>Food Item</th>
                  <th>Quantity</th>
                  <th>Deadline</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {donationRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.id}</td>
                    <td>{request.restaurant}</td>
                    <td>{request.food}</td>
                    <td>{request.quantity}</td>
                    <td>{request.deadline}</td>
                    <td>
                      <span
                        className={`organization-status-badge ${request.status.toLowerCase()}`}
                      >
                        {request.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="organization-dashboard-card recent-activities-card">
          <div className="organization-card-heading">
            <h2>Recent Activities</h2>
          </div>

          <div className="organization-activity-list">
            {activities.map((activity, index) => (
              <div className="organization-activity-item" key={index}>
                <span
                  className={`organization-activity-dot ${activity.color}`}
                />
                <div>
                  <strong>{activity.title}</strong>
                  <p>{activity.description}</p>
                  <span className="organization-activity-date">
                    {activity.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}

export default OrganizationDashboard;
