import React from "react";
import { Row, Col, Card, ListGroup, Container } from "react-bootstrap";
import AdminSidebar from "./AdminSidebar";
import AdminNavbars from "./AdminNavbars";

const reviews = [
  { id: 1, name: "Alice Johnson", rating: 5, comment: "Great Service. Love it" },
  { id: 2, name: "Bob Smith", rating: 4, comment: "Amazing stay! Staff were friendly and rooms were clean." },
  { id: 3, name: "Charlie Brown", rating: 3, comment: "Great service but WiFi was a bit slow." },
  { id: 4, name: "David Lee", rating: 3, comment: "Room was fine but check-in took too long." },
];

function AdminCustomers() {
  const navbarHeight = 60; // adjust if your navbar is taller
  const sidebarWidth = 220;

  return (
    <div>
      {/* Navbar */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000 }}>
        <AdminNavbars />
      </div>

      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          top: navbarHeight,
          left: 0,
          width: sidebarWidth,
          bottom: 0,
          background: "#000",
          color: "#fff",
          overflowY: "auto",
          zIndex: 999,
        }}
      >
        <AdminSidebar />
      </div>

      {/* Main Content */}
      <div
        style={{
          marginLeft: sidebarWidth,
          marginTop: navbarHeight,
          padding: "20px",
        }}
      >
        <Container fluid>
          <h2 className="mb-4">Customer Feedback and Response</h2>
          <p>View and respond to guest reviews to improve service and customer satisfaction.</p>

          <Row>
            <Col md={6}>
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title>Feedback & Reviews</Card.Title>
                  <ListGroup variant="flush" className="mt-3">
                    {reviews.map((review) => (
                      <ListGroup.Item key={review.id}>
                        <strong>{review.name}</strong> <br />
                        {"⭐".repeat(review.rating)}
                        {"☆".repeat(5 - review.rating)}
                        <p className="mb-1 text-muted">{review.comment}</p>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default AdminCustomers;
