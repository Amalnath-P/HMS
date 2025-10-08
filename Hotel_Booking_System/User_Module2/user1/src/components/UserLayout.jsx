import React from "react";
import { Outlet } from "react-router-dom";
import NavbarMenu from "./NavbarMenu";

const UserLayout = () => {
  return (
    <>
      <NavbarMenu />
      <div className="p-3">
        <Outlet /> {/* Page content for users */}
      </div>
    </>
  );
};

export default UserLayout;
