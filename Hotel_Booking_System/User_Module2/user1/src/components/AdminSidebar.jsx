import React from "react";
import { NavLink } from "react-router-dom";

function AdminSidebar() {
  const menuItems = [
    { path: "/admin", label: "Dashboard" },
    { path: "/adminhotelowners", label: "Add Hotels" },
    { path: "/admincustomers", label: "Customers Feedbacks" },
    { path: "/adminrooms", label: "Reports" },
  ];

  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        background: "#000000ff",
        color: "#fff",
        padding: "20px",
        position: "fixed",
        top: "60px",
        left: 0
      }}
    >
      <h2 style={{ color: "rgba(243, 100, 34, 1)", marginBottom: "40px" }}></h2>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {menuItems.map((item, index) => (
          <li key={index} style={{ marginBottom: "20px" }}>
            <NavLink
              to={item.path}
              style={({ isActive }) => ({
                display: "block",
                padding: "20px 20px",
                borderRadius: "8px",
                color: isActive ? "#f8fc0aff" : "#fff",
                background: isActive ? "rgba(255,255,255,0.1)" : "transparent",
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
                transition: "all 0.3s ease"
              })}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminSidebar;
