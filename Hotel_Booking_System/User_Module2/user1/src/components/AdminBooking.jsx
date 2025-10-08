import React, { useEffect, useState } from "react";
import { Table, Container } from "react-bootstrap";
import AdminNavbars from "./AdminNavbars";
import AdminSidebar from "./AdminSidebar";

function AdminBooking() {
  const defaultHotels = [
    { hotelName: "Ocean View Resort", totalRooms: 678, contactInfo: 9887676541, hotelAddress: "Ernakulam" },
    { hotelName: "City Inn", totalRooms: 678, contactInfo: 9887676541, hotelAddress: "Ernakulam" },
    { hotelName: "Hilltop Hotel", totalRooms: 678, contactInfo: 9887676541, hotelAddress: "Ernakulam" },
    { hotelName: "Sunset Lodge", totalRooms: 678, contactInfo: 9887676541, hotelAddress: "Ernakulam" },
  ];

  const [list, setList] = useState(defaultHotels);

  useEffect(() => {
    const storedHotels = JSON.parse(localStorage.getItem("hotels")) || [];
    const mergedHotels = [...defaultHotels, ...storedHotels];
    setList(mergedHotels);
  }, []);

  const navbarHeight = 60; // adjust if your navbar is taller
  const sidebarWidth = 220;

  return (
    <div>
      {/* Navbar */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000 }}>
        <AdminNavbars />
      </div>

      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          top: navbarHeight,
          left: 0,
          width: sidebarWidth,
          bottom: 0,
          background: "#000",
          color: "#fff",
          overflowY: "auto",
          zIndex: 999,
        }}
      >
        <AdminSidebar />
      </div>

      {/* Main content */}
      <div
        style={{
          marginLeft: sidebarWidth,
          marginTop: navbarHeight,
          padding: "20px",
        }}
      >
        <Container fluid>
          <h2 className="mb-4">Hotel Details</h2>
          <Table striped bordered hover responsive className="custom-table shadow-sm">
            <thead>
              <tr>
                <th>SL NO:</th>
                <th>Hotel Name</th>
                <th>Total Rooms</th>
                <th>Contact Info</th>
                <th>Address</th>
              </tr>
            </thead>
            <tbody>
              {list.map((booking, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{booking.hotelName}</td>
                  <td>{booking.totalRooms}</td>
                  <td>{booking.contactInfo}</td>
                  <td>{booking.hotelAddress}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Container>
      </div>
    </div>
  );
}

export default AdminBooking;
