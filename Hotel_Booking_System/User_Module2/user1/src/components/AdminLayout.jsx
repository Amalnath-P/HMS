import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import AdminNavbars from "./AdminNavbars";   // use your admin navbar
import AdminSidebar from "./AdminSidebar"; // use your admin sidebar

const AdminLayout = () => {
  const location = useLocation();

  // routes where we want to HIDE navbar + sidebar
  const hiddenRoutes = ["/", "/register", "/adminprofile"];

  const shouldHideLayout = hiddenRoutes.includes(location.pathname);

  if (shouldHideLayout) {
    // If hidden, just show the child page directly
    return <Outlet />;
  }

  return (
    <div className="flex h-screen w-full">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white">
        <AdminSidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1">
        {/* Navbar */}
        <div className="h-16 bg-white shadow">
          <AdminNavbars />
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
