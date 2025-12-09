import React, { useState } from "react";
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import DashboardPage from "./pages/DashboardPage";
import CustomersPage from "./pages/CustomersPage";
import SettingsPage from "./pages/SettingsPage";
import "./App.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState("DashboardPage");

  return (
    <div className="app-container">
      {/* HEADER ALWAYS FIXED */}
      <Header currentPage={currentPage} onMenuClick={setCurrentPage} />

      <div className="main-layout">
        {/* SIDEBAR BELOW HEADER */}
        <Sidebar currentPage={currentPage} onMenuClick={setCurrentPage} />

        {/* PAGE CONTENT */}
        <main className="content">
          {currentPage === "dashboard" && <DashboardPage />}
          {currentPage === "customers" && <CustomersPage />}
          {currentPage === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
