import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { PersonCircle } from "react-bootstrap-icons";

const AppNavbar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm" fixed="top">
      <Container>
        {/* Left: Company name */}
        <Navbar.Brand href="/">QuickStay</Navbar.Brand>

        {/* Right: Nav items */}
        <Nav className="ms-auto d-flex align-items-center">
          <PersonCircle size={28} style={{ cursor: "pointer" }} />
          <Nav.Link href="/profile" className="text-white ms-2">
            Profile
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
