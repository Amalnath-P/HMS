import { Card, Table, Row, Col } from "react-bootstrap";
// import "./Style.css";

export default function AdminAnalyticsReport() {
  const revenueStats = {
    totalRevenue: "$42,300",
    avgBookingValue: "$210",
    occupancyRate: "78%",
    cancelledBookings: 15,
  };

  const topHotels = [
    { id: 1, name: "Ocean View Resort", bookings: 120, revenue: "$12,000" },
    { id: 2, name: "City Inn", bookings: 95, revenue: "$9,800" },
    { id: 3, name: "Hilltop Hotel", bookings: 80, revenue: "$8,200" },
    { id: 4, name: "Sunset Lodge", bookings: 60, revenue: "$6,100" },
  ];

  const recentBookings = [
    { id: 1, customer: "Alice Johnson", hotel: "Ocean View Resort", amount: "$250", date: "2025-08-20" },
    { id: 2, customer: "Mark Lee", hotel: "City Inn", amount: "$180", date: "2025-08-21" },
    { id: 3, customer: "Sophia Patel", hotel: "Hilltop Hotel", amount: "$220", date: "2025-08-22" },
    { id: 4, customer: "James Smith", hotel: "Sunset Lodge", amount: "$200", date: "2025-08-23" },
  ];

  return (
    <div className="p-3">
      {/* Revenue Summary */}
      <Row className="mb-4">
        <Col md={3}>
          <Card bg="primary" text="white" className="shadow-sm text-center">
            <Card.Body>
              <Card.Title >Total Revenue</Card.Title>
              <h4>{revenueStats.totalRevenue}</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card bg="success" text="white" className="shadow-sm text-center">
            <Card.Body>
              <Card.Title>Avg. Booking Value</Card.Title>
              <h4>{revenueStats.avgBookingValue}</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card bg="warning" text="dark" className="shadow-sm text-center">
            <Card.Body>
              <Card.Title>Occupancy Rate</Card.Title>
              <h4>{revenueStats.occupancyRate}</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card bg="danger" text="white" className="shadow-sm text-center">
            <Card.Body>
              <Card.Title>Cancelled Bookings</Card.Title>
              <h4>{revenueStats.cancelledBookings}</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Top Hotels Table */}
      <Card className="shadow-sm mb-4">
        <Card.Header as="h5" className="bi bi-buildings-fill" style={{backgroundColor:"black"}}> Top Performing Hotels</Card.Header>
        <Card.Body>
          <Table striped hover responsive bg="danger" text="white" className="shadow-sm text-center">
            <thead>
              <tr>
                <th>#</th>
                <th>Hotel</th>
                <th>Bookings</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topHotels.map((hotel, index) => (
                <tr key={hotel.id}>
                  <td>{index + 1}</td>
                  <td>{hotel.name}</td>
                  <td>{hotel.bookings}</td>
                  <td>{hotel.revenue}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Recent Bookings Table */}
      <Card className="shadow-sm">
        <Card.Header as="h5" className="bi bi-book-fill" style={{backgroundColor:"black"}}> Recent Bookings</Card.Header>
        <Card.Body>
          <Table bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Hotel</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking, index) => (
                <tr key={booking.id}>
                  <td>{index + 1}</td>
                  <td>{booking.customer}</td>
                  <td>{booking.hotel}</td>
                  <td>{booking.amount}</td>
                  <td>{booking.date}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
}
