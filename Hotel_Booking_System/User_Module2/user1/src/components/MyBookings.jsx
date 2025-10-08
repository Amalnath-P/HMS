import React, { useEffect, useState } from 'react';
import { Container, Table, Button } from 'react-bootstrap';
import "../App.css";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  // Load bookings from localStorage on mount
  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("myBookings")) || [];
    setBookings(storedBookings);
  }, []);

  // Cancel a booking
  const handleCancel = (id) => {
    const updatedBookings = bookings.filter(booking => booking.id !== id);
    setBookings(updatedBookings);
    localStorage.setItem("myBookings", JSON.stringify(updatedBookings));
  };

  if (bookings.length === 0) {
    return (
      <Container className="mt-4">
        <h2>My Bookings</h2>
        <p>You have no bookings yet.</p>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h2>My Bookings</h2>
      <Table striped bordered hover className="mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Room Name</th> {/* Added Room Name Column */}
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.name}</td> {/* Display room name */}
              <td>{booking.date}</td>
              <td>{booking.status || "Confirmed"}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleCancel(booking.id)}>
                  Cancel
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default MyBookings;
