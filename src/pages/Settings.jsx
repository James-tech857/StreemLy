import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Settings({ light, theme, setFavourite }) {
  const navigate = useNavigate();

  // Load current user credentials from localStorage
  const [name, setName] = useState(localStorage.getItem("name") || "");
  const [email, setEmail] = useState(localStorage.getItem("email") || "");
  
  // Password change states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Feedback toast message
  const [message, setMessage] = useState({ text: "", type: "" });

  const showFeedback = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 2500);
  };

  // 1. Update Account Info (Name & Email)
  const handleUpdateAccount = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      showFeedback("Name and email cannot be empty.", "error");
      return;
    }
    localStorage.setItem("name", name.trim());
    localStorage.setItem("email", email.trim());
    showFeedback("Account details updated!", "success");
  };

  // 2. Update Password
  const handleChangePassword = (e) => {
    e.preventDefault();
    const savedPassword = localStorage.getItem("password");

    if (currentPassword !== savedPassword) {
      showFeedback("Current password is incorrect.", "error");
      return;
    }
    if (!newPassword || newPassword.length < 4) {
      showFeedback("New password must be at least 4 characters.", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      showFeedback("New passwords do not match.", "error");
      return;
    }

    localStorage.setItem("password", newPassword);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    showFeedback("Password changed successfully!", "success");
  };

  // 3. Log Out (Matches App.jsx auth check)
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/Login");
  };

  // 4. Delete Account & Clear All Data
  const handleDeleteAccount = () => {
    const confirmed = window.confirm(
      "Are you sure? This will delete your account and clear your saved favourites."
    );
    if (confirmed) {
      localStorage.removeItem("name");
      localStorage.removeItem("email");
      localStorage.removeItem("password");
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("favourite");
      if (setFavourite) setFavourite([]);
      navigate("/SignUp");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8 space-y-6">
      {/* Top Navigation Bar with Back Button */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-yellow-500">
          Account Settings
        </h1>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 font-semibold text-sm rounded-lg transition cursor-pointer"
        >
          <span className="text-red-600 font-bold text-md md:text-lg">Back</span>
          <span>←</span>
        </button>
      </div>


      {/* Floating Notification Banner */}
      {message.text && (
        <div
          className={`p-3 rounded-lg text-sm font-semibold text-center ${
            message.type === "error"
              ? "bg-red-600 text-white"
              : "bg-green-600 text-white"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Section 1: Edit Account Details */}
      <form
        onSubmit={handleUpdateAccount}
        className="bg-gray-100 dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-4"
      >
        <h2 className="text-lg font-bold">Profile Information</h2>
        <div>
          <label className="block text-sm font-semibold mb-1">Display Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-red-600"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-red-600"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition cursor-pointer"
        >
          Save Changes
        </button>
      </form>

      {/* Section 2: Change Password */}
      <form
        onSubmit={handleChangePassword}
        className="bg-gray-100 dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-4"
      >
        <h2 className="text-lg font-bold">Change Password</h2>
        <div>
          <label className="block text-sm font-semibold mb-1">Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-red-600"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password"
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-red-600"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-red-600"
            />
          </div>
        </div>
        <button
          type="submit"
          className="px-5 py-2 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-semibold rounded-lg transition cursor-pointer"
        >
          Update Password
        </button>
      </form>

      {/* Section 3: Appearance & App Preferences */}
      <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">App Theme</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Currently using <span className="font-semibold capitalize">{light || "light"}</span> mode
          </p>
        </div>
        {theme && (
          <button
            type="button"
            onClick={theme}
            className="px-4 py-2 bg-gray-300 dark:bg-gray-700 hover:opacity-80 font-semibold rounded-lg transition cursor-pointer"
          >
            Switch to {light === "light" ? "Dark" : "Light"} Mode
          </button>
        )}
      </div>

      {/* Section 4: Session & Danger Zone */}
      <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-2xl border border-red-500/30 space-y-4">
        <h2 className="text-lg font-bold text-red-500">Account Actions</h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleLogout}
            className="px-5 py-2 bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 text-white font-semibold rounded-lg transition cursor-pointer"
          >
            Log Out
          </button>
          <button
            type="button"
            onClick={handleDeleteAccount}
            className="px-5 py-2 bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white font-semibold rounded-lg transition cursor-pointer"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
