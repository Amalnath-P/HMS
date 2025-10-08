import React from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";

function AdminNavbars() {
  return (
    <Navbar bg="dark" variant="dark"  className="shadow-sm w-100"  fixed="top" >
      <Container fluid  >
        {/* Brand / Logo */}<Container fluid className="p-1.5">
        <Navbar.Brand href="/admin"className="bi bi-buildings-fill" style={{ color: "rgba(231, 228, 226, 1)", fontFamily: "sans-serif", fontSize : "2rem", width: "220px",height: "100vh",top:"0px" ,padding: "20px"}}>  
          Quick Stay
        </Navbar.Brand></Container>

        {/* Toggle for mobile */}
        <Navbar.Toggle aria-controls="admin-navbar-nav" />

        <Navbar.Collapse id="admin-navbar-nav">
          {/* Left side links */}
          <Nav className="me-auto">
            <Nav.Link href="/"></Nav.Link>
            <Nav.Link href="/booking"></Nav.Link>
            <Nav.Link href="/customers"></Nav.Link>
            <Nav.Link href="/hotelsowners"></Nav.Link>
            <Nav.Link href="/rooms"></Nav.Link>
          </Nav>

          {/* Right side (User Profile) */}
          <Nav>
            <NavDropdown
              title="Admin"
              id="admin-nav-dropdown"
              align="end"
              menuVariant="dark"
            >
              <NavDropdown.Item href="/adminprofile">Profile</NavDropdown.Item>
              <NavDropdown.Item href="/adminbookings">Hotel List</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="/">Logout</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AdminNavbars;
