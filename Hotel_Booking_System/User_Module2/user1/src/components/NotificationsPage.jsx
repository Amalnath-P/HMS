import React from "react";
import { Row, Col, Card, ListGroup, Badge } from "react-bootstrap";

// Dummy notifications data
const notifications = {
  newBookings: [
    { id: 1, guest: "John Doe", room: "Deluxe Suite", date: "2025-08-24" },
    { id: 2, guest: "Emma Smith", room: "Standard Room", date: "2025-08-25" },
  ],
  cancellations: [
    { id: 3, guest: "David Brown", room: "Executive Suite", date: "2025-08-23" },
  ],
  paymentReminders: [
    { id: 4, guest: "Sophia Johnson", amount: "$250", due: "2025-08-26" },
    { id: 5, guest: "Michael Lee", amount: "$120", due: "2025-08-27" },
  ],
};

function NotificationsPage() {
  return (
    <div className="p-4">
      <h4 className="mb-4">Notifications & Alerts</h4>

      <Row className="g-4">
        {/* New Booking Alerts */}
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>
                New Booking Alerts <Badge bg="success">{notifications.newBookings.length}</Badge>
              </Card.Title>
              <ListGroup variant="flush" className="mt-3">
                {notifications.newBookings.map((n) => (
                  <ListGroup.Item key={n.id}>
                    <strong>{n.guest}</strong> booked <em>{n.room}</em> <br />
                    <small className="text-muted">Date: {n.date}</small>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>

        {/* Cancellation Alerts */}
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>
                Cancellation Alerts <Badge bg="danger">{notifications.cancellations.length}</Badge>
              </Card.Title>
              <ListGroup variant="flush" className="mt-3">
                {notifications.cancellations.map((n) => (
                  <ListGroup.Item key={n.id}>
                    <strong>{n.guest}</strong> cancelled <em>{n.room}</em> <br />
                    <small className="text-muted">Date: {n.date}</small>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>

        {/* Payment Reminders */}
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>
                Payment Reminders <Badge bg="warning" text="dark">{notifications.paymentReminders.length}</Badge>
              </Card.Title>
              <ListGroup variant="flush" className="mt-3">
                {notifications.paymentReminders.map((n) => (
                  <ListGroup.Item key={n.id}>
                    <strong>{n.guest}</strong> - Amount Due: <em>{n.amount}</em> <br />
                    <small className="text-muted">Due Date: {n.due}</small>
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

export default NotificationsPage;
