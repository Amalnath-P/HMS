import React from "react";
import { Row, Col, Card, Table, Badge, ListGroup ,Container } from "react-bootstrap";
import Navbars from "../components/Navbars";
import Sidebar from "../components/Sidebar";

// Dummy customer booking data
// const customers = [
//   {
//     id: 1,
//     name: "John Doe",
//     email: "john@example.com",
//     bookings: [
//       { room: "Deluxe Suite", checkIn: "2025-08-01", checkOut: "2025-08-04", status: "Completed" },
//       { room: "Standard Room", checkIn: "2025-08-20", checkOut: "2025-08-22", status: "Cancelled" },
//     ],
//   },
//   {
//     id: 2,
//     name: "Emma Smith",
//     email: "emma@example.com",
//     bookings: [
//       { room: "Executive Suite", checkIn: "2025-08-10", checkOut: "2025-08-14", status: "Completed" },
//     ],
//   },
//   {
//     id: 3,
//     name: "David Brown",
//     email: "david@example.com",
//     bookings: [
//       { room: "Single Room", checkIn: "2025-08-18", checkOut: "2025-08-19", status: "Ongoing" },
//     ],
//   },
// ];

// Dummy feedback/reviews
const reviews = [
  { id: 1, name: "Alice Johnson", rating: 5, comment: "Great Service.Love it" },
  { id: 2, name: "Bob Smith", rating: 4, comment: "Amazing stay! Staff were friendly and rooms were clean." },
  { id: 2, name: "Charlie Brown", rating: 3, comment: "Great service but WiFi was a bit slow." },
  { id: 3, name: "David Lee", rating: 3, comment: "Room was fine but check-in took too long." },
];

// function getStatusBadge(status) {
//   switch (status) {
//     case "Completed":
//       return <Badge bg="success">Completed</Badge>;
//     case "Ongoing":
//       return <Badge bg="primary">Ongoing</Badge>;
//     case "Cancelled":
//       return <Badge bg="danger">Cancelled</Badge>;
//     default:
//       return <Badge bg="secondary">{status}</Badge>;
//   }
// }

function Customers() {
  return (
    <div > <Navbars/><Sidebar/>
         <Container fluid className="p-4"><br /><br />
      <h2 className="mb-4">Customer Feedback and Response</h2>
      <p>View and respond to guest reviews to improve service and customer satisfaction</p><br></br></Container>

      <Row className="ps-5">
        {/* Recent Customers & Booking History */}
        {/* <Col md={7}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Recent Customers & Booking History</Card.Title>
              <Table striped bordered hover responsive className="mt-3">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Email</th>
                    <th>Room</th>
                    <th>Check-In</th>
                    <th>Check-Out</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) =>
                    customer.bookings.map((booking, index) => (
                      <tr key={`${customer.id}-${index}`}>
                        <td>{customer.name}</td>
                        <td>{customer.email}</td>
                        <td>{booking.room}</td>
                        <td>{booking.checkIn}</td>
                        <td>{booking.checkOut}</td>
                        <td>{getStatusBadge(booking.status)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col> */}

        {/* Feedback & Reviews */}
        <Col md={5}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Feedback & Reviews</Card.Title>
              <ListGroup variant="flush" className="mt-3">
                {reviews.map((review) => (
                  <ListGroup.Item key={review.id}>
                    <strong>{review.name}</strong> <br />
                    {"⭐".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                    <p className="mb-1 text-muted">{review.comment}</p>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Customers;