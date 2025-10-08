import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // 🔹 Clear authentication data (adjust based on your app)
    localStorage.removeItem("token");
    localStorage.removeItem("adminData");
    sessionStorage.clear();

    // 🔹 Redirect to login page
    navigate("/");
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Logging out...</h2>
    </div>
  );
};

export default AdminLogout;
