import React, { useState } from "react";
import "./Sidebar.css";

/**
 * Sidebar Navigation Component
 * - Supports Dashboard, Customers, Settings
 * - Collapsible (default collapsed)
 * - Highlights active page
 * - Works on mobile + desktop layouts
 */
export default function Sidebar({ currentPage, onMenuClick }) {
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <aside className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      {/* Collapse Toggle Button */}
      <button
        className="toggle-btn"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? "☰" : "×"}
      </button>

      {/* Navigation Buttons */}
      <nav className="menu-list">
        {/* Dashboard */}
        <button
          className={currentPage === "dashboard" ? "active" : ""}
          onClick={() => onMenuClick("dashboard")}
        >
          <span className="icon">📊</span>
          <span className="label">Dashboard</span>
        </button>

        {/* Customers */}
        <button
          className={currentPage === "customers" ? "active" : ""}
          onClick={() => onMenuClick("customers")}
        >
          <span className="icon">👥</span>
          <span className="label">Customers</span>
        </button>

        {/* Settings */}
        <button
          className={currentPage === "settings" ? "active" : ""}
          onClick={() => onMenuClick("settings")}
        >
          <span className="icon">⚙️</span>
          <span className="label">Settings</span>
        </button>
      </nav>
    </aside>
  );
}
