
import { useRef, useState } from "react";
import "./AdminProfile.css";

const defaultProfile = {
  fullName: "Sagya Ghimire",
  email: "sagya.ghimire@foodsync.org.np",
  contactNumber: "+977 9841234560",
  role: "System Administrator",
  profilePicture: "",
};

function AdminProfile() {
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState(() => {
    try {
      const savedProfile = localStorage.getItem("foodsync-admin-profile");
      return savedProfile
        ? { ...defaultProfile, ...JSON.parse(savedProfile) }
        : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  const [originalProfile, setOriginalProfile] = useState(profile);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const updateProfile = (field, value) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handlePictureChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      setMessageType("error");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Profile picture must be smaller than 2 MB.");
      setMessageType("error");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateProfile("profilePicture", reader.result);
      setMessage("");
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (!profile.fullName.trim() || !profile.email.trim()) {
      setMessage("Full name and email address are required.");
      setMessageType("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    if (newPassword && !currentPassword) {
      setMessage("Enter your current password before changing it.");
      setMessageType("error");
      return;
    }

    if (currentPassword && !newPassword) {
      setMessage("Enter a new password.");
      setMessageType("error");
      return;
    }

    if (newPassword && newPassword.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    localStorage.setItem("foodsync-admin-profile", JSON.stringify(profile));
    setOriginalProfile(profile);

    if (currentPassword || newPassword) {
      setMessage(
        "Profile saved. Password updating requires backend authentication."
      );
      setMessageType("success");
    } else {
      setMessage("Profile updated successfully.");
      setMessageType("success");
    }

    setCurrentPassword("");
    setNewPassword("");
  };

  const handleCancel = () => {
    setProfile(originalProfile);
    setCurrentPassword("");
    setNewPassword("");
    setMessage("");
    setMessageType("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="admin-profile-page">
      <form className="admin-profile-card" onSubmit={handleSave}>
        <div className="profile-identity">
          <div className="profile-avatar">
            {profile.profilePicture ? (
              <img src={profile.profilePicture} alt="Administrator profile" />
            ) : (
              <span>SG</span>
            )}
          </div>

          <div className="profile-identity-details">
            <h2>{profile.fullName || "Administrator"}</h2>
            <p>System Administrator · Account ID ADM-001</p>

            <input
              ref={fileInputRef}
              className="profile-file-input"
              type="file"
              accept="image/*"
              onChange={handlePictureChange}
            />

            <button
              type="button"
              className="update-picture-button"
              onClick={() => fileInputRef.current?.click()}
            >
              Update Profile Picture
            </button>
          </div>
        </div>

        <div className="profile-divider" />

        <div className="profile-fields-grid">
          <div className="profile-field">
            <label htmlFor="adminFullName">Full Name</label>
            <input
              id="adminFullName"
              type="text"
              value={profile.fullName}
              onChange={(event) =>
                updateProfile("fullName", event.target.value)
              }
            />
          </div>

          <div className="profile-field">
            <label htmlFor="adminEmail">Email Address</label>
            <input
              id="adminEmail"
              type="email"
              value={profile.email}
              onChange={(event) => updateProfile("email", event.target.value)}
            />
          </div>

          <div className="profile-field">
            <label htmlFor="adminContact">Contact Number</label>
            <input
              id="adminContact"
              type="tel"
              value={profile.contactNumber}
              onChange={(event) =>
                updateProfile("contactNumber", event.target.value)
              }
            />
          </div>

          <div className="profile-field">
            <label htmlFor="adminRole">Administrator Role</label>
            <input
              id="adminRole"
              type="text"
              value={profile.role}
              readOnly
            />
          </div>
        </div>

        <div className="profile-divider password-divider" />

        <h3 className="profile-password-heading">Change Password</h3>

        <div className="profile-fields-grid password-fields-grid">
          <div className="profile-field">
            <label htmlFor="currentPassword">Current Password</label>
            <input
              id="currentPassword"
              type="password"
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
            />
          </div>

          <div className="profile-field">
            <label htmlFor="newPassword">New Password</label>
            <input
              id="newPassword"
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
            />
          </div>
        </div>

        <div className="profile-divider profile-bottom-divider" />

        {message && (
          <p className={`profile-message profile-message-${messageType}`}>
            {message}
          </p>
        )}

        <div className="profile-form-actions">
          <button
            type="button"
            className="profile-cancel-button"
            onClick={handleCancel}
          >
            Cancel
          </button>

          <button type="submit" className="profile-save-button">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminProfile;
