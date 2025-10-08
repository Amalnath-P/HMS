import React, { useEffect, useState } from "react";
import { Container, Table, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";

const RoomList = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const savedRooms = JSON.parse(localStorage.getItem("rooms")) || [];
    setRooms(savedRooms);
  }, []);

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
          {rooms.map((room) => (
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
                <Button as={Link} to={`/rooms/${room.id}`} variant="primary" size="sm">
                  Details
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default RoomList;
