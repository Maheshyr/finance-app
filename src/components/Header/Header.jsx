import React from "react";
import "./Header.css";
import logo from "../../assets/finance.png";
import profile from "../../assets/profile.png";
import notification from "../../assets/notification.png";

function Header({ currentPage, onMenuClick }) {
  return (
    <header className="header">
      {/* Left section → Logo + App title */}
      <div className="header-left">
        <img src={logo} alt="Logo" className="app-logo" />
        <h2 className="app-title">FinSmart</h2>
      </div>

      {/* Right section → Notification + Profile icons */}
      <div className="header-right">
        {/* Notification bell icon (click event can be used to open notification panel) */}
        <img
          src={notification}
          alt="Notification"
          className="notification-icon"
          onClick={() => ""} // TODO: Placeholder → Replace with your logic (ex: open dropdown panel)
        />

        {/* User profile image (click can be used to open user menu/settings/logout) */}
        <img
          src={profile}
          alt="User Profile"
          className="user-profile"
          onClick={() => ""} // TODO: Placeholder → Add profile-related actions here
        />
      </div>
    </header>
  );
}

export default Header;
