import React, { useEffect, useState } from "react";
import { Container, Card, Row, Col, Table } from "react-bootstrap";
import { FaBed, FaCalendarCheck, FaDoorOpen } from "react-icons/fa";
import { rooms, bookings } from "../data/Data";
import "../App.css";
import Hero from "./Hero";
import Footer from "./Footer";

const Dashboard = () => {
  const totalRooms = rooms.length;
  const today = new Date().toISOString().split("T")[0];
  const bookingsToday = bookings.filter((b) => b.date === today).length;
  const availableRooms = rooms.filter((r) => r.status === "Available").length;

  // Animated counters
  const [counterRooms, setCounterRooms] = useState(0);
  const [counterBookings, setCounterBookings] = useState(0);
  const [counterAvailable, setCounterAvailable] = useState(0);

  useEffect(() => {
    const duration = 1000;
    let start = 0;
    const incrementRooms = totalRooms / (duration / 50);
    const incrementBookings = bookingsToday / (duration / 50);
    const incrementAvailable = availableRooms / (duration / 50);

    const interval = setInterval(() => {
      start += 1;
      setCounterRooms((prev) =>
        prev + incrementRooms > totalRooms ? totalRooms : prev + incrementRooms
      );
      setCounterBookings((prev) =>
        prev + incrementBookings > bookingsToday
          ? bookingsToday
          : prev + incrementBookings
      );
      setCounterAvailable((prev) =>
        prev + incrementAvailable > availableRooms
          ? availableRooms
          : prev + incrementAvailable
      );
      if (start > duration / 50) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, [totalRooms, bookingsToday, availableRooms]);

  const cardData = [
    {
      title: "Total Rooms",
      value: Math.round(counterRooms),
      bg: "info",
      icon: <FaBed size={40} />,
    },
    {
      title: "Bookings Today",
      value: Math.round(counterBookings),
      bg: "success",
      icon: <FaCalendarCheck size={40} />,
    },
    {
      title: "Available Rooms",
      value: Math.round(counterAvailable),
      bg: "warning",
      icon: <FaDoorOpen size={40} />,
    },
  ];

  return (
    <div className="dashboard-container"><Hero/>
      <Container className="dashboard-overlay">
        <h2 className="dashboard-title"></h2>

        {/* Summary Cards */}
        <Row className="mt-4">
          {cardData.map((card, idx) => (
            <Col md={4} key={idx} className="mb-3">
              <Card
                className={`dashboard-card bg-${card.bg} text-white text-center p-4`}
              >
                <div className="mb-3">{card.icon}</div>
                <Card.Title>{card.title}</Card.Title>
                <Card.Text style={{ fontSize: "28px", fontWeight: "700" }}>
                  {card.value}
                </Card.Text>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Recent Bookings Table */}
        <Card className="mt-5 recent-bookings-card">
          <Card.Header className="bg-dark text-white">
            Recent Bookings
          </Card.Header>
          <Card.Body>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Room</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 5).map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.room}</td>
                    <td>{booking.date}</td>
                    <td>
                      <span
                        className={`badge ${
                          booking.status === "Confirmed"
                            ? "bg-success"
                            : booking.status === "Pending"
                            ? "bg-warning"
                            : "bg-danger"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Container><br />
      <Footer/>
    </div>
  );
};

export default Dashboard;
