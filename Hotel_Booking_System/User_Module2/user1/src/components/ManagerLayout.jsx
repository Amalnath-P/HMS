import React from "react";
import { Outlet } from "react-router-dom";
import AppNavbar from "./AppNavbar";
import Sidebar from "./Sidebar";

const ManagerLayout = () => {
  return (
    <div className="d-flex flex-column" style={{ minHeight: "100vh" }}>
      {/* Fixed Navbar */}
      <AppNavbar />

      <div className="d-flex flex-grow-1" style={{ marginTop: "56px" }}>
        {/* Sidebar on the left */}
        <Sidebar />

        {/* Main content area */}
        <div className="flex-grow-1 p-3">
          <Outlet /> {/* Nested manager route renders here */}
        </div>
      </div>
    </div>
  );
};

export default ManagerLayout;
