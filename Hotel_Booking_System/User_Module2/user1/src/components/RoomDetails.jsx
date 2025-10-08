import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Button, Form, Row, Col } from "react-bootstrap";

const RoomDetails = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkin: "",
    checkout: "",
    guests: 1,
  });

  useEffect(() => {
    const savedRooms = JSON.parse(localStorage.getItem("rooms")) || [];
    const roomFound = savedRooms.find((r) => r.id.toString() === id);
    setRoom(roomFound || null);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!room) return;

    const existingBookings = JSON.parse(localStorage.getItem("myBookings")) || [];
    const newBooking = {
      id: Date.now(),
      roomType: room.type,
      price: room.price,
      date: new Date().toLocaleDateString(),
      ...formData,
      status: "Confirmed",
    };

    localStorage.setItem("myBookings", JSON.stringify([...existingBookings, newBooking]));
    alert(`Booking submitted for ${room.type}`);
    setFormData({ name: "", email: "", checkin: "", checkout: "", guests: 1 });
  };

  if (!room) return <Container className="mt-4 text-light">Room not found!</Container>;

  return (
    <Container className="mt-4">
      <Row>
        <Col md={6}>
          <Card className="room-card mb-4 bg-dark text-light">
            <Card.Header>Room Details</Card.Header>
            <Card.Body>
              <Card.Title>{room.name}</Card.Title>
              <Card.Text>Type: {room.type}</Card.Text>
              <Card.Text>Price per night: ${room.price}</Card.Text>
              <Card.Text>Status: {room.status}</Card.Text>
              {room.facilities && (
                <Card.Text>Facilities: {room.facilities.join(", ")}</Card.Text>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="room-card mb-4 bg-dark text-light">
            <Card.Header>Book Now</Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-secondary text-light"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-secondary text-light"
                  />
                </Form.Group>

                <Row>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Check-in</Form.Label>
                      <Form.Control
                        type="date"
                        name="checkin"
                        value={formData.checkin}
                        onChange={handleChange}
                        required
                        className="bg-secondary text-light"
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Check-out</Form.Label>
                      <Form.Control
                        type="date"
                        name="checkout"
                        value={formData.checkout}
                        onChange={handleChange}
                        required
                        className="bg-secondary text-light"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Guests</Form.Label>
                  <Form.Control
                    type="number"
                    name="guests"
                    value={formData.guests}
                    min={1}
                    max={10}
                    onChange={handleChange}
                    required
                    className="bg-secondary text-light"
                  />
                </Form.Group>

                <Button type="submit" variant="success" className="w-100">
                  Book Now
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RoomDetails;
