import React from "react";
import { Card, Button, Row, Col, Container } from "react-bootstrap";
// import Sidebar from "../components/Sidebar";
// import Navbars from "../components/Navbars";
import AdminNavbars from "./AdminNavbars";

const AdminProfile = () => {
  const admin = {
    name: "Heisenberg",
    email: "admin@hotelbooking.com",
    role: "Administrator",
    phone: "+91 98765 43210",
    address: " 308 Negra Arroyo Lane, Albuquerque, New Mexico. 87104",
    joined: "Jan 15, 2023",
    image: "https://www.slashfilm.com/img/gallery/breaking-bads-bryan-cranston-has-one-condition-to-play-walter-white-again/intro-1724445313.jpg" // Replace with actual profile image
  };

  return (
    <div><AdminNavbars/><br /><br /><br />
        <h1 style={{maxWidth:"600px",marginLeft:"275px"}}>Admin Profile</h1>
        {/* <p style={{textAlign:"center"}}>Manage your account details, update personal information, and keep your profile secure.</p> */}
    <Container className="mt-5" style={{maxWidth:"770px",marginLeft:0}}>
      <Row className="justify-content-center" >
        <Col md={6} >
          <Card className="shadow-lg border-0 rounded-3" style={{backgroundColor:"#b4dae9ff"}}>
            <Card.Img
              variant="top"
              src={admin.image}
              className="rounded-circle mx-auto mt-4"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
              href="/"
            />
            <Card.Body className="text-center">
              <Card.Title className="fw-bold fs-4">{admin.name}</Card.Title>
              <Card.Subtitle className="mb-3 text-muted">
                {admin.role}
              </Card.Subtitle>
              <Card.Text>
                <strong>Email:</strong> {admin.email} <br />
                <strong>Phone:</strong> {admin.phone} <br />
                <strong>Address:</strong> {admin.address} <br />
                <strong>Joined:</strong> {admin.joined}
              </Card.Text>

              <div className="d-flex justify-content-center gap-2 mt-3">
                {/* <Button variant="primary">Edit Profile</Button> */}
                <Button variant="danger" href="/">Logout</Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container></div>
  )
};

export default AdminProfile;
