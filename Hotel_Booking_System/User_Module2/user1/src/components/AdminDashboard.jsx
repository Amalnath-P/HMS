import React from "react";
import { Col, Card, Row, ListGroup, Container, Table } from "react-bootstrap";
import AnalyticsReport from "./AdminAnalyticsReport";
import AdminNavbars from "./AdminNavbars";
import AdminSidebar from "./AdminSidebar";
import "bootstrap-icons/font/bootstrap-icons";

function AdminDashboard() {
  const stats = {
    hotels: 12,
    owners: 8,
    rooms: 45,
    bookings: 30,
  };

  const activities = [
    { id: 1, action: "New hotel added: Ocean View Resort", time: "2 mins ago" },
    { id: 2, action: "Room booked at City Inn", time: "10 mins ago" },
    { id: 3, action: "Owner registered: John Doe", time: "30 mins ago" },
    { id: 4, action: "Booking cancelled at Hilltop Hotel", time: "1 hour ago" },
    { id: 5, action: "New room added to Sunset Lodge", time: "2 hours ago" },
  ];

  const recentBookings = [
    { id: 101, guest: "Alice Johnson", hotel: "Ocean View Resort", room: "Deluxe", date: "2025-08-20" },
    { id: 102, guest: "Bob Smith", hotel: "City Inn", room: "Standard", date: "2025-08-21" },
    { id: 103, guest: "Charlie Brown", hotel: "Hilltop Hotel", room: "Suite", date: "2025-08-21" },
    { id: 104, guest: "David Lee", hotel: "Sunset Lodge", room: "Double", date: "2025-08-22" },
  ];

  const topHotels = [
    { name: "Ocean View Resort", bookings: 15 },
    { name: "City Inn", bookings: 10 },
    { name: "Hilltop Hotel", bookings: 8 },
    { name: "Sunset Lodge", bookings: 5 },
  ];

  return (
    <div>
      {/* Navbar */}
      <AdminNavbars />

      <div className="d-flex">
        {/* Sidebar */}
        <div
          style={{
            width: "250px",
            position: "fixed",
            top: "56px",
            left: 0,
            bottom: 0,
            background: "#000",
            color: "#fff",
            overflowY: "auto",
          }}
        >
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div
          style={{
            marginLeft: "250px",
            marginTop: "56px",
            padding: "20px",
            width: "100%",
          }}
        >
          <Container fluid>
            <h2 className="mb-3">Dashboard Overview</h2>
            <p>Get a quick overview of hotel performance, bookings, and recent activities.</p>

            {/* Summary Cards */}
            <Row className="g-3 mb-4">
              <Col md={3}>
                <Card bg="primary" text="light" className="shadow-sm text-center">
                  <Card.Body>
                    <Card.Title>
                      <i className="bi bi-buildings-fill me-2"></i>Hotels
                    </Card.Title>
                    <Card.Text style={{ fontSize: "1.6rem", fontWeight: "bold" }}>
                      {stats.hotels}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={3}>
                <Card bg="warning" text="dark" className="shadow-sm text-center">
                  <Card.Body>
                    <Card.Title>
                      <i className="bi bi-person-fill me-2"></i>Owners
                    </Card.Title>
                    <Card.Text style={{ fontSize: "1.6rem", fontWeight: "bold" }}>
                      {stats.owners}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={3}>
                <Card bg="success" text="light" className="shadow-sm text-center">
                  <Card.Body>
                    <Card.Title>
                      <i className="bi bi-door-closed-fill me-2"></i>Rooms
                    </Card.Title>
                    <Card.Text style={{ fontSize: "1.6rem", fontWeight: "bold" }}>
                      {stats.rooms}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={3}>
                <Card bg="danger" text="light" className="shadow-sm text-center">
                  <Card.Body>
                    <Card.Title>
                      <i className="bi bi-book-fill me-2"></i>Bookings
                    </Card.Title>
                    <Card.Text style={{ fontSize: "1.6rem", fontWeight: "bold" }}>
                      {stats.bookings}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* Main Tables Section */}
            <Row>
              <Col md={8}>
                <Card className="shadow-sm mb-4">
                  <Card.Header
                    as="h5"
                    style={{ backgroundColor: "black", color: "white" }}
                  >
                    <i className="bi bi-calendar me-2"></i>Recent Bookings
                  </Card.Header>
                  <Card.Body>
                    <Table striped bordered hover responsive className="text-center">
                      <thead className="table-dark">
                        <tr>
                          <th>#</th>
                          <th>Guest</th>
                          <th>Hotel</th>
                          <th>Room</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentBookings.map((booking) => (
                          <tr key={booking.id}>
                            <td>{booking.id}</td>
                            <td>{booking.guest}</td>
                            <td>{booking.hotel}</td>
                            <td>{booking.room}</td>
                            <td>{booking.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card.Body>
                </Card>

                <Card className="shadow-sm">
                  <Card.Header
                    as="h5"
                    style={{ backgroundColor: "black", color: "white" }}
                  >
                    <i className="bi bi-trophy-fill me-2"></i>Top Hotels by Bookings
                  </Card.Header>
                  <Card.Body>
                    <Table striped bordered hover responsive className="text-center">
                      <thead className="table-dark">
                        <tr>
                          <th>Hotel</th>
                          <th>Bookings</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topHotels.map((hotel) => (
                          <tr key={hotel.name}>
                            <td>{hotel.name}</td>
                            <td>{hotel.bookings}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card.Body>
                </Card>
              </Col>

              {/* Recent Activity */}
              <Col md={4}>
                <Card className="shadow-sm">
                  <Card.Header
                    as="h5"
                    style={{ backgroundColor: "black", color: "white" }}
                  >
                    <i className="bi bi-clock-history me-2"></i>Recent Activity
                  </Card.Header>
                  <ListGroup variant="flush">
                    {activities.map((activity) => (
                      <ListGroup.Item key={activity.id}>
                        <div className="d-flex justify-content-between">
                          <span>{activity.action}</span>
                          <small className="text-muted">{activity.time}</small>
                        </div>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Card>
              </Col>
            </Row>

            {/* Analytics Section */}
            <Card className="shadow-sm mt-4">
              <Card.Header
                as="h5"
                style={{ backgroundColor: "black", color: "white" }}
              >
                <i className="bi bi-graph-up-arrow me-2"></i>Analytics Overview
              </Card.Header>
              <Card.Body>
                <AnalyticsReport />
              </Card.Body>
            </Card>
          </Container>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
