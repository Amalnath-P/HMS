import React, { useEffect, useState } from "react";
import { Row, Col, Table, Card } from "react-bootstrap";

function CheckInOutPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("myBookings")) || [];
    setBookings(storedBookings);
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const upcomingCheckIns = bookings.filter((b) => b.checkin >= today);
  const upcomingCheckOuts = bookings.filter((b) => b.checkout >= today);

  return (
    <div className="p-4">
      <h4 className="fw-bold mb-4">Upcoming Check-ins & Check-outs</h4>

      <Row className="g-4">
        <Col md={12}>
          {/* Upcoming Check-ins */}
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <Card.Title>Upcoming Check-ins</Card.Title>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Room Type</th>
                    <th>Check-In</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingCheckIns.length > 0 ? (
                    upcomingCheckIns.map((b) => (
                      <tr key={b.id}>
                        <td>{b.name}</td>
                        <td>{b.roomType}</td>
                        <td>{b.checkin}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">
                        No upcoming check-ins
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>

          {/* Upcoming Check-outs */}
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Upcoming Check-outs</Card.Title>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Room Type</th>
                    <th>Check-Out</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingCheckOuts.length > 0 ? (
                    upcomingCheckOuts.map((b) => (
                      <tr key={b.id}>
                        <td>{b.name}</td>
                        <td>{b.roomType}</td>
                        <td>{b.checkout}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">
                        No upcoming check-outs
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default CheckInOutPage;
