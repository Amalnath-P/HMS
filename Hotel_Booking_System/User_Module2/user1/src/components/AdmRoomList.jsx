import React, { useEffect, useState } from "react";
import { Container, Table, Button, Badge } from "react-bootstrap";

const AdmRoomList = () => {
  const [rooms, setRooms] = useState([]);

  // Load rooms from localStorage
  useEffect(() => {
    const savedRooms = JSON.parse(localStorage.getItem("rooms")) || [];
    setRooms(savedRooms);
  }, []);

  // Delete room function
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      const updatedRooms = rooms.filter((room) => room.id !== id);
      setRooms(updatedRooms);
      localStorage.setItem("rooms", JSON.stringify(updatedRooms));
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="text-light">Room List</h2>
      <Table bordered hover responsive className="bg-dark text-light">
        <thead>
          <tr>
            <th>ID</th>
            <th>Room Name</th>
            <th>Type</th>
            <th>Price ($)</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rooms.length > 0 ? (
            rooms.map((room) => (
              <tr key={room.id}>
                <td>{room.id}</td>
                <td>{room.name}</td>
                <td>{room.type}</td>
                <td>${room.price}</td>
                <td>
                  <Badge bg={room.status === "Available" ? "success" : "danger"}>
                    {room.status}
                  </Badge>
                </td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(room.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No rooms added yet.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
};

export default AdmRoomList;
