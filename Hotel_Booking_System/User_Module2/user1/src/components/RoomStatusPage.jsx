import React, { useState } from "react";
import { Table, Badge, Card, Form } from "react-bootstrap";

const initialRooms = [
  { id: 101, type: "Deluxe Suite", status: "Occupied" },
  { id: 102, type: "Standard Room", status: "Available" },
  { id: 103, type: "Executive Suite", status: "Under Maintenance" },
  { id: 104, type: "Single Room", status: "Occupied" },
  { id: 105, type: "Double Room", status: "Available" },
  { id: 106, type: "Single Room", status: "Available" },
  { id: 107, type: "Double Room", status: "Occupied" },
];

function getStatusBadge(status) {
  switch (status) {
    case "Occupied":
      return <Badge bg="danger">Occupied</Badge>;
    case "Available":
      return <Badge bg="success">Available</Badge>;
    case "Under Maintenance":
      return <Badge bg="warning" text="dark">Under Maintenance</Badge>;
    default:
      return <Badge bg="secondary">{status}</Badge>;
  }
}

function RoomStatusPage() {
  const [rooms, setRooms] = useState(initialRooms);
  const [filter, setFilter] = useState("All");

  // ✅ Filter logic
  const filteredRooms =
    filter === "All"
      ? rooms
      : rooms.filter((room) => room.type.toLowerCase().includes(filter.toLowerCase()));

  // ✅ Quick update handler
  const handleStatusChange = (roomId, newStatus) => {
    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId ? { ...room, status: newStatus } : room
      )
    );
  };

  return (
    <div className="p-4">
      <h4 className="mb-4">Room Status Overview</h4>

      {/* Filter Dropdown */}
      <Form.Select
        aria-label="Filter by Room Type"
        className="mb-3"
        style={{ maxWidth: "300px" }}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All Room Types</option>
        <option value="Single">Single</option>
        <option value="Double">Double</option>
        <option value="Suite">Suite</option>
      </Form.Select>

      <Card className="shadow-sm">
        <Card.Body>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Room No.</th>
                <th>Room Type</th>
                <th>Status</th>
                <th>Quick Update</th>
              </tr>
            </thead>
            <tbody>
              {filteredRooms.length > 0 ? (
                filteredRooms.map((room) => (
                  <tr key={room.id}>
                    <td>{room.id}</td>
                    <td>{room.type}</td>
                    <td>{getStatusBadge(room.status)}</td>
                    <td>
                      <Form.Select
                        size="sm"
                        value={room.status}
                        onChange={(e) =>
                          handleStatusChange(room.id, e.target.value)
                        }
                      >
                        <option value="Available">Available</option>
                        <option value="Occupied">Occupied</option>
                        <option value="Under Maintenance">Under Maintenance</option>
                      </Form.Select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center text-muted">
                    No rooms found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
}

export default RoomStatusPage;