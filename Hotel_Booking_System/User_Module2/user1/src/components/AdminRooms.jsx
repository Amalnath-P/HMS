import React from "react";
import { Card, Row, Col, Container } from "react-bootstrap";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";
import AdminNavbars from "./AdminNavbars";
import AdminSidebar from "./AdminSidebar";

const AdminRooms = () => {
  // ---------------- Sample Data ----------------
  const bookingsData = [
    { month: "Jan", bookings: 30 },
    { month: "Feb", bookings: 45 },
    { month: "Mar", bookings: 60 },
    { month: "Apr", bookings: 40 },
    { month: "May", bookings: 80 },
  ];

  const revenueData = [
    { name: "Room Revenue", value: 4000 },
    { name: "Food & Beverage", value: 2500 },
    { name: "Other Services", value: 1500 },
  ];

  const occupancyData = [
    { day: "Mon", occupancy: 70 },
    { day: "Tue", occupancy: 55 },
    { day: "Wed", occupancy: 80 },
    { day: "Thu", occupancy: 60 },
    { day: "Fri", occupancy: 90 },
    { day: "Sat", occupancy: 95 },
    { day: "Sun", occupancy: 75 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

  // ---------------- Render ----------------
  return (
    <div>
      {/* Navbar */}
      <AdminNavbars />

      <div className="d-flex">
        {/* Sidebar */}
        <div
          style={{
            width: "250px",
            position: "fixed",
            top: "56px", // Height of navbar
            left: 0,
            bottom: 0,
            background: "#000",
            color: "#fff",
            overflowY: "auto",
          }}
        >
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div
          style={{
            marginLeft: "250px",
            marginTop: "56px",
            padding: "30px",
            backgroundColor: "#f8f9fa",
            minHeight: "100vh",
            width: "100%",
          }}
        >
          <Container fluid>
            <h2 className="mb-3">Analytics & Reports</h2>
            <p>
              Track bookings, revenue, and performance trends with visual
              reports and insights.
            </p>
            <br />

            {/* ----------- Charts Section ----------- */}
            <Row>
              {/* Bar Chart - Monthly Bookings */}
              <Col md={6} className="mb-4">
                <Card className="shadow-sm">
                  <Card.Body>
                    <Card.Title className="text-center">
                      📊 Monthly Bookings
                    </Card.Title>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={bookingsData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="bookings" fill="#0d6efd" />
                      </BarChart>
                    </ResponsiveContainer>
                  </Card.Body>
                </Card>
              </Col>

              {/* Pie Chart - Revenue Sources */}
              <Col md={6} className="mb-4">
                <Card className="shadow-sm">
                  <Card.Body>
                    <Card.Title className="text-center">
                      💰 Revenue Sources
                    </Card.Title>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={revenueData}
                          dataKey="value"
                          nameKey="name"
                          outerRadius={120}
                          fill="#8884d8"
                          label
                        >
                          {revenueData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* Line Chart - Weekly Occupancy */}
            <Row>
              <Col md={12}>
                <Card className="shadow-sm">
                  <Card.Body>
                    <Card.Title className="text-center">
                      📈 Weekly Occupancy (%)
                    </Card.Title>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={occupancyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="occupancy"
                          stroke="#198754"
                          strokeWidth={3}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </div>
      </div>
    </div>
  );
};

export default AdminRooms;
