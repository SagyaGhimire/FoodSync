
import { useState } from "react";
import "./Notifications.css";

const initialNotifications = [
  {
    id: 1,
    type: "restaurant",
    title: "New restaurant registration awaiting approval",
    description:
      "Bhaktapur Clay Oven (Taumadhi Square, Bhaktapur) submitted sample registration details for review.",
    date: "11 Dec 2026",
    time: "14:22",
    read: false,
  },
  {
    id: 2,
    type: "organisation",
    title: "New recipient organisation registration",
    description:
      "Chitwan Sahaayata Kendra (Bharatpur-10, Chitwan) requested approval with 55 kg/day receiving capacity.",
    date: "10 Dec 2026",
    time: "16:40",
    read: false,
  },
  {
    id: 3,
    type: "donation",
    title: "New donation created (DON-2415)",
    description:
      "Himalayan Hearth Kitchen created an 18.5 kg sample donation request for Kathmandu Community Food Bank.",
    date: "11 Dec 2026",
    time: "13:10",
    read: false,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const markAsRead = (id) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const getIcon = (type) => {
    if (type === "restaurant") return "▦";
    if (type === "organisation") return "▦";
    return "♧";
  };

  return (
    <div className="notifications-page">
      <div className="notifications-toolbar">
        <span className="notifications-unread-count">
          {unreadCount} unread notifications
        </span>

        <button
          className="mark-all-read-button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          <span>✓✓</span>
          Mark All as Read
        </button>
      </div>

      <div className="notifications-list">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <article
              className={`notification-card ${
                notification.read ? "notification-read" : "notification-unread"
              }`}
              key={notification.id}
            >
              <div
                className={`notification-icon notification-icon-${notification.type}`}
              >
                {getIcon(notification.type)}
              </div>

              <div className="notification-content">
                <div className="notification-title-row">
                  {!notification.read && (
                    <span className="notification-unread-dot" />
                  )}

                  <h3>{notification.title}</h3>
                </div>

                <p>{notification.description}</p>

                <span className="notification-date">
                  {notification.date} · {notification.time}
                </span>
              </div>

              {!notification.read ? (
                <button
                  className="mark-read-button"
                  onClick={() => markAsRead(notification.id)}
                >
                  Mark as Read
                </button>
              ) : (
                <span className="notification-read-label">Read</span>
              )}
            </article>
          ))
        ) : (
          <div className="notifications-empty">
            <span>✓</span>
            <h3>You're all caught up!</h3>
            <p>There are no notifications to display.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
