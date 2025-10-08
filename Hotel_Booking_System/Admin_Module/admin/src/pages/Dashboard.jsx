import React from "react";
import { Col, Card, Row, ListGroup, Container, Table } from "react-bootstrap";
import AnalyticsReport from "../components/AnalyticsReport";
import Navbars from "../components/Navbars";
import "bootstrap-icons/font/bootstrap-icons";
// import Style from "../components/Style.css";
// import "./Style.css";
import "../components/Style.css";
import Sidebar from "../components/Sidebar";



function Dashboard() {
  const stats = {
    hotels: 12,
    owners: 8,
    rooms: 45,
    bookings: 30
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
    <div>      <Navbars/><Sidebar/>
      <Container fluid className="p-4"><br /><br />
        <h2 className="mb-4">Dashboard</h2>
<p>Get a quick overview of hotel performance, bookings, and recent activities in one place.</p><br></br>
        {/* Summary cards */}
        <Row className="g-3">
          <Col md={3}>
            <Card bg="primary" text="" className="mb-3 shadow">
              <Card.Body>
                <Card.Title className="bi bi-buildings-fill"> Hotels</Card.Title>
                <Card.Text style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                  {stats.hotels}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card  bg="warning" text="" className="mb-3 shadow"  >
              <Card.Body>
                <Card.Title className="bi bi-person-fill"> Owners</Card.Title>
                <Card.Text style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                  {stats.owners}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card bg="success"text="dark" className="mb-3 shadow">
              <Card.Body>
                <Card.Title className="bi bi-door-closed-fill"> Rooms</Card.Title>
                <Card.Text style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                  {stats.rooms}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card bg="danger" text="dark" className="mb-3 shadow">
              <Card.Body>
                <Card.Title className="bi bi-book-fill"> Bookings</Card.Title>
                <Card.Text style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                  {stats.bookings}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Tables & Recent Activity */}
        <Row>
          <Col md={8} >
            <Card className="shadow-sm mb-4" >
              <Card.Header as="h5" className="bi bi-calendar" style={{backgroundColor:"black"}}> Recent Bookings</Card.Header>
              <Card.Body>
                <Table striped bordered hover responsive className="custom-table shadow-sm">
                  <thead>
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

            <Card className="shadow-sm" >
              <Card.Header as="h5" className="bi bi-trophy-fill" style={{backgroundColor:"black"}}> Top Hotels by Bookings</Card.Header>
              <Card.Body>
                <Table striped bordered hover responsive >
                  <thead>
                    <tr>
                      <th>Hotel</th>
                      <th>Bookings</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topHotels.map((hotel, index) => (
                      <tr key={index}>
                        <td>{hotel.name}</td>
                        <td>{hotel.bookings}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow-sm">
              <Card.Header as="h5" className="bi bi-clock-history" style={{backgroundColor:"black"}}> Recent Activity</Card.Header>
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
      </Container>

      {/* Analytics section */}
      <AnalyticsReport />

    </div>
  );
}

export default Dashboard;
