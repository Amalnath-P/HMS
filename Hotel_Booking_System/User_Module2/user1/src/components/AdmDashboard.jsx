import React from "react";
import { Card, Image, Row, Col, Table, Badge } from "react-bootstrap";

// ✅ Keep bookings and getStatusBadge outside Dashboard
const bookings = [
  { id: 1, name: "John Doe", room: "Deluxe Suite", amount: "$250", status: "Confirmed" },
  { id: 2, name: "Emma Smith", room: "Standard Room", amount: "$120", status: "Pending" },
  { id: 3, name: "David Brown", room: "Executive Suite", amount: "$400", status: "Cancelled" },
  { id: 4, name: "Sophia Johnson", room: "Single Room", amount: "$90", status: "Confirmed" },
];

const getStatusBadge = (status) => {
  switch (status) {
    case "Confirmed":
      return <Badge bg="success">Confirmed</Badge>; // Green
    case "Pending":
      return (
        <Badge bg="warning" text="dark">
          Pending
        </Badge>
      ); // Yellow
    case "Cancelled":
      return <Badge bg="danger">Cancelled</Badge>; // Red
    default:
      return <Badge bg="secondary">{status}</Badge>;
  }
};

function AdmDashboard() {
  return (   
    <div className="text-left font-outfit p-6 ">
      <h1 className="text-3xl font-bold ">Dashboard</h1>
      <p className="text-gray-500 text-sm mt-1">
        The hotel booking dashboard gives owners a quick overview of bookings,
        revenue, and room management in one place.
      </p>
      <br />
      <h5>Dashboard Review</h5>

      {/* CARD */}
      <Row className="g-4 " style={{ maxWidth: "900px" }}>
        {/* Total Revenue */}
        <Col>
          <Card
            className="shadow-sm border-0 text-center"
            style={{ width: "16rem" }}
          >
            <Card.Body className="d-flex align-items-center">
              <Image
                src="/src/assets/revenue.png"
                alt="Revenue Icon"
                width={40}
                height={40}
                className="me-3"
              />
              <div>
                <Card.Title className="mb-1">Total Revenue</Card.Title>
                <Card.Text className="fs-5 fw-bold text-success">
                  $25,400
                </Card.Text>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Total Bookings */}
        <Col>
          <Card
            className="shadow-sm border-0 text-center"
            style={{ width: "16rem" }}
          >
            <Card.Body className="d-flex align-items-center">
              <Image
                src="/src/assets/bookings.png"
                alt="Bookings Icon"
                width={40}
                height={40}
                className="me-3"
              />
              <div>
                <Card.Title className="mb-1">Total Bookings</Card.Title>
                <Card.Text className="fs-5 fw-bold text-primary">128</Card.Text>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Room Occupancy */}
        <Col>
          <Card
            className="shadow-sm border-0 text-center"
            style={{ width: "16rem" }}
          >
            <Card.Body className="d-flex align-items-center">
              <Image
                src="/src/assets/occupancy.png"
                alt="Occupancy Icon"
                width={40}
                height={40}
                className="me-3"
              />
              <div>
                <Card.Title className="mb-1">Room Occupancy</Card.Title>
                <Card.Text className="fs-5 fw-bold text-warning">76%</Card.Text>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <br />

      <h5>Recent Bookings</h5>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Guest Name</th>
            <th>Room Name</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, index) => (
            <tr key={booking.id}>
              <td>{index + 1}</td>
              <td>{booking.name}</td>
              <td>{booking.room}</td>
              <td>{booking.amount}</td>
              <td>{getStatusBadge(booking.status)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default AdmDashboard;