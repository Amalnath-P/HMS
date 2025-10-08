import React, { useEffect, useState } from "react";
import { Row, Col, Card, Table, Badge, ListGroup } from "react-bootstrap";
import { FaStar } from "react-icons/fa";

// Static/dummy feedback (default reviews)
const defaultReviews = [
  { id: 1, name: "Sophia Johnson", rating: 5, comment: "Amazing stay! Staff were friendly and rooms were clean." },
  { id: 2, name: "Michael Lee", rating: 4, comment: "Great service but WiFi was a bit slow." },
  { id: 3, name: "Olivia Miller", rating: 3, comment: "Room was fine but check-in took too long." },
];

function getStatusBadge(status) {
  switch (status) {
    case "Confirmed":
      return <Badge bg="success">Confirmed</Badge>;
    case "Completed":
      return <Badge bg="success">Completed</Badge>;
    case "Ongoing":
      return <Badge bg="primary">Ongoing</Badge>;
    case "Cancelled":
      return <Badge bg="danger">Cancelled</Badge>;
    default:
      return <Badge bg="secondary">{status}</Badge>;
  }
}

// Function to render stars
function renderStars(rating) {
  return (
    <>
      {[...Array(5)].map((_, i) => (
        <FaStar
          key={i}
          size={16}
          color={i < rating ? "#ffc107" : "#e4e5e9"}
          style={{ marginRight: 2 }}
        />
      ))}
    </>
  );
}

function CustomerManagementPage() {
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState(defaultReviews);

  useEffect(() => {
    // Load bookings saved from RoomDetails.jsx
    const savedBookings = JSON.parse(localStorage.getItem("myBookings")) || [];
    setBookings(savedBookings);

    // Load reviews saved from CustomerFeedback.jsx
    const savedReviews = JSON.parse(localStorage.getItem("customerFeedbacks")) || [];
    const formattedReviews = savedReviews.map((fb) => ({
      id: fb.id || Date.now(),
      name: fb.name || "Anonymous User",
      rating: fb.rating,
      comment: fb.feedback,
    }));
    setReviews((prev) => [...prev, ...formattedReviews]);
  }, []);

  return (
    <div className="p-4">
      <h4 className="mb-4">Customer Management</h4>

      <Row className="g-4">
        {/* Recent Customers & Booking History */}
        <Col md={7}>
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
                    <th>Guests</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center text-muted">
                        No bookings yet.
                      </td>
                    </tr>
                  ) : (
                    bookings.map((booking) => (
                      <tr key={booking.id}>
                        <td>{booking.name}</td>
                        <td>{booking.email}</td>
                        <td>{booking.roomType}</td>
                        <td>{booking.checkin}</td>
                        <td>{booking.checkout}</td>
                        <td>{booking.guests}</td>
                        <td>{getStatusBadge(booking.status)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        {/* Feedback & Reviews */}
        <Col md={5}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Feedback & Reviews</Card.Title>
              <div style={{ maxHeight: "350px", overflowY: "auto" }}>
                <ListGroup variant="flush" className="mt-3">
                  {reviews.map((review) => (
                    <ListGroup.Item key={review.id}>
                      <strong>{review.name}</strong>
                      <div>{renderStars(review.rating)}</div>
                      <p className="mb-1 text-muted">{review.comment}</p>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default CustomerManagementPage;
