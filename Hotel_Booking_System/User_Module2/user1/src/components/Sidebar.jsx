import React from "react";
import { Nav } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { 
  MdDashboard, 
  MdAdd, 
  MdList, 
  MdFeedback, 
  MdLogout, 
  MdCheckCircle, 
  MdHotel 
} from "react-icons/md";

const Sidebar = () => {
  const navigate = useNavigate();

  // Sidebar links
  const SidebarLinks = [
    { name: "Dashboard", path: "/dash", icon: <MdDashboard size={22} /> },
    { name: "Add Room", path: "/manager/add-room", icon: <MdAdd size={22} /> },
    { name: "List Room", path: "/manager/list-room", icon: <MdList size={22} /> },
    { name: "Feedbacks", path: "/feedbacks", icon: <MdFeedback size={22} /> },
    { name: "Checkings", path: "/checkings", icon: <MdCheckCircle size={22} /> },
    { name: "Available Rooms", path: "/availrooms", icon: <MdHotel size={22} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <div
      className="d-flex flex-column text-white"
      style={{ width: "220px", height: "100vh", backgroundColor: "#1f2937" }} // dark shade
    >
      {/* <h5 className="text-center py-3 border-bottom border-secondary">QuickStay</h5> */}
      <Nav className="flex-column">
        {SidebarLinks.map((item, idx) => (
          <Nav.Link
            as={NavLink}
            to={item.path}
            key={idx}
            className="d-flex align-items-center gap-2 px-3 py-2 text-white"
            style={({ isActive }) => ({
              backgroundColor: isActive ? "#374151" : "transparent", // slightly lighter on active
              fontWeight: isActive ? "600" : "normal",
              color: "white",
            })}
          >
            {item.icon}
            {item.name}
          </Nav.Link>
        ))}

        {/* Logout */}
        <Nav.Link
          onClick={handleLogout}
          className="d-flex align-items-center gap-2 px-3 py-2 text-danger"
          style={{ cursor: "pointer" }}
        >
          <MdLogout size={22} />
          Logout
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
