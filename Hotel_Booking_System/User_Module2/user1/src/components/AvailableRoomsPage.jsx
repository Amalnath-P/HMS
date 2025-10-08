import React from "react";
import { Table, Button, Badge } from "react-bootstrap";

// Dummy data (replace with API later)
const rooms = [
  {
    id: 1,
    name: "Deluxe Suite",
    type: "Suite",
    price: 250,
    status: "Available",
    facilities: ["Wi-Fi", "Air Conditioning", "TV", "Mini Bar"],
  },
  {
    id: 2,
    name: "Standard Room",
    type: "Double",
    price: 120,
    status: "Available",
    facilities: ["Wi-Fi", "Air Conditioning"],
  },
  {
    id: 3,
    name: "Executive Suite",
    type: "Suite",
    price: 400,
    status: "Occupied",
    facilities: ["Wi-Fi", "AC", "TV", "Jacuzzi", "Balcony"],
  },
  {
    id: 4,
    name: "Single Room",
    type: "Single",
    price: 90,
    status: "Available",
    facilities: ["Wi-Fi"],
  },
];

function AvailableRoomsPage() {
  // Filter only available rooms for users
  const availableRooms = rooms.filter((room) => room.status === "Available");

  return (
    <div className="p-4">
      <h4 className="mb-4">Available Rooms</h4>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Room Name</th>
            <th>Type</th>
            <th>Price (per night)</th>
            <th>Facilities</th>
            <th>Status</th>
            {/* <th>Action</th> */}
          </tr>
        </thead>
        <tbody>
          {availableRooms.length > 0 ? (
            availableRooms.map((room) => (
              <tr key={room.id}>
                <td>{room.name}</td>
                <td>{room.type}</td>
                <td>${room.price}</td>
                <td>{room.facilities.join(", ")}</td>
                <td>
                  <Badge bg="success">{room.status}</Badge>
                </td>
                <td>
                  {/* <Button variant="primary" size="sm">
                    Book Now
                  </Button> */}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center text-muted">
                No rooms available at the moment.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
}

export default AvailableRoomsPage;