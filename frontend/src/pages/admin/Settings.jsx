
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

const defaultSettings = {
  platformName: "FoodSync",
  contactEmail: "support@foodsync.org.np",
  description:
    "AI-based surplus food forecasting and redistribution platform for small and medium-sized restaurants.",
  newUserNotifications: true,
  donationNotifications: true,
  systemNotifications: true,
};

function Settings() {
  const navigate = useNavigate();

  const [settings, setSettings] = useState(() => {
    try {
      const savedSettings = localStorage.getItem("foodsync-admin-settings");
      return savedSettings
        ? { ...defaultSettings, ...JSON.parse(savedSettings) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [savedMessage, setSavedMessage] = useState("");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordMessage, setPasswordMessage] = useState("");

  useEffect(() => {
    if (!savedMessage) return;

    const timeout = setTimeout(() => setSavedMessage(""), 3000);
    return () => clearTimeout(timeout);
  }, [savedMessage]);

  const updateSetting = (name, value) => {
    setSettings((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const saveSettings = (event) => {
    event.preventDefault();

    if (!settings.platformName.trim() || !settings.contactEmail.trim()) {
      setSavedMessage("Platform name and contact email are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.contactEmail)) {
      setSavedMessage("Please enter a valid contact email.");
      return;
    }

    localStorage.setItem(
      "foodsync-admin-settings",
      JSON.stringify(settings)
    );

    setSavedMessage("Settings saved successfully.");
  };

  const handlePasswordChange = (event) => {
    event.preventDefault();

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      setPasswordMessage("Please complete all password fields.");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordMessage("New password must contain at least 8 characters.");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordMessage("New passwords do not match.");
      return;
    }

    setPasswordMessage(
      "Password changes will be enabled after backend authentication is connected."
    );
  };

  const handleLogout = () => {
    navigate("/login");
  };

  const closePasswordModal = () => {
    setShowPasswordModal(false);
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setPasswordMessage("");
  };

  return (
    <div className="system-settings-page">
      <form onSubmit={saveSettings}>
        <section className="settings-card general-settings-card">
          <h3>General Settings</h3>

          <div className="settings-general-grid">
            <div className="settings-field">
              <label htmlFor="platformName">Platform Name</label>
              <input
                id="platformName"
                type="text"
                value={settings.platformName}
                onChange={(event) =>
                  updateSetting("platformName", event.target.value)
                }
              />
            </div>

            <div className="settings-field">
              <label htmlFor="contactEmail">Contact Email</label>
              <input
                id="contactEmail"
                type="email"
                value={settings.contactEmail}
                onChange={(event) =>
                  updateSetting("contactEmail", event.target.value)
                }
              />
            </div>
          </div>

          <div className="settings-field settings-description-field">
            <label htmlFor="platformDescription">Platform Description</label>
            <textarea
              id="platformDescription"
              rows="2"
              value={settings.description}
              onChange={(event) =>
                updateSetting("description", event.target.value)
              }
            />
          </div>
        </section>

        <section className="settings-card security-settings-card">
          <h3>Account &amp; Security</h3>

          <div className="active-session-box">
            <div className="active-session-info">
              <strong>Active Session</strong>
              <span>
                Signed in as sagya.ghimire@foodsync.org.np · Kathmandu, Nepal
              </span>
            </div>

            <div className="session-actions">
              <button
                type="button"
                className="change-password-button"
                onClick={() => setShowPasswordModal(true)}
              >
                Change Password
              </button>

              <button
                type="button"
                className="settings-logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </section>

        <section className="settings-card notification-settings-card">
          <h3>Notification Preferences</h3>

          <div className="notification-preference-row">
            <label htmlFor="newUserNotifications">
              New user registration notifications
            </label>

            <input
              id="newUserNotifications"
              type="checkbox"
              checked={settings.newUserNotifications}
              onChange={(event) =>
                updateSetting("newUserNotifications", event.target.checked)
              }
            />
          </div>

          <div className="notification-preference-row">
            <label htmlFor="donationNotifications">
              Donation activity notifications
            </label>

            <input
              id="donationNotifications"
              type="checkbox"
              checked={settings.donationNotifications}
              onChange={(event) =>
                updateSetting("donationNotifications", event.target.checked)
              }
            />
          </div>

          <div className="notification-preference-row">
            <label htmlFor="systemNotifications">
              Important system notifications
            </label>

            <input
              id="systemNotifications"
              type="checkbox"
              checked={settings.systemNotifications}
              onChange={(event) =>
                updateSetting("systemNotifications", event.target.checked)
              }
            />
          </div>
        </section>

        <section className="settings-card platform-information-card">
          <h3>Platform Information</h3>

          <div className="platform-info-grid">
            <p>
              Application Name: <strong>FoodSync Admin Panel</strong>
            </p>

            <p>
              Application Version: <strong>v1.4.0</strong>
            </p>
          </div>

          <p className="platform-technology">
            Built on the MERN Stack (MongoDB, Express.js, React.js, Node.js)
            with Random Forest Regression surplus forecasting and rule-based
            recipient matching.
          </p>
        </section>

        <div className="settings-save-area">
          {savedMessage && (
            <span
              className={
                savedMessage.includes("successfully")
                  ? "settings-save-success"
                  : "settings-save-error"
              }
            >
              {savedMessage}
            </span>
          )}

          <button type="submit" className="save-settings-button">
            Save Changes
          </button>
        </div>
      </form>

      {showPasswordModal && (
        <div className="password-modal-overlay">
          <div
            className="password-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="passwordModalTitle"
          >
            <div className="password-modal-heading">
              <h3 id="passwordModalTitle">Change Password</h3>
              <button
                type="button"
                onClick={closePasswordModal}
                aria-label="Close password dialog"
              >
                ×
              </button>
            </div>

            <form onSubmit={handlePasswordChange}>
              <div className="settings-field">
                <label htmlFor="currentPassword">Current Password</label>
                <input
                  id="currentPassword"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(event) =>
                    setPasswordData((current) => ({
                      ...current,
                      currentPassword: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="settings-field">
                <label htmlFor="newPassword">New Password</label>
                <input
                  id="newPassword"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(event) =>
                    setPasswordData((current) => ({
                      ...current,
                      newPassword: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="settings-field">
                <label htmlFor="confirmPassword">Confirm New Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(event) =>
                    setPasswordData((current) => ({
                      ...current,
                      confirmPassword: event.target.value,
                    }))
                  }
                />
              </div>

              {passwordMessage && (
                <p className="password-modal-message">{passwordMessage}</p>
              )}

              <div className="password-modal-actions">
                <button
                  type="button"
                  className="password-cancel-button"
                  onClick={closePasswordModal}
                >
                  Cancel
                </button>

                <button type="submit" className="password-submit-button">
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;
