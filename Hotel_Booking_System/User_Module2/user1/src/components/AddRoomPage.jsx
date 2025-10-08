import React, { useState } from "react";
import { Form, Button, Card, Row, Col } from "react-bootstrap";

function AddRoomPage() {
  const [roomData, setRoomData] = useState({
    name: "",
    type: "",
    price: "",
    status: "Available",
    facilities: [],
    images: [],
  });

  const facilitiesOptions = [
    "Wi-Fi",
    "Air Conditioning",
    "TV",
    "Mini Bar",
    "Balcony",
    "Room Service",
    "Swimming Pool Access",
    "Gym Access",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRoomData({ ...roomData, [name]: value });
  };

  const handleFacilityChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setRoomData({ ...roomData, facilities: [...roomData.facilities, value] });
    } else {
      setRoomData({
        ...roomData,
        facilities: roomData.facilities.filter((f) => f !== value),
      });
    }
  };

  const handleFileChange = (e) => {
    setRoomData({ ...roomData, images: Array.from(e.target.files) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const existingRooms = JSON.parse(localStorage.getItem("rooms")) || [];
    const newRoom = { id: Date.now(), ...roomData };
    localStorage.setItem("rooms", JSON.stringify([...existingRooms, newRoom]));
    alert("Room added successfully!");
    setRoomData({
      name: "",
      type: "",
      price: "",
      status: "Available",
      facilities: [],
      images: [],
    });
  };

  return (
    <div className="p-4">
      <h4 className="mb-4 text-light">Add New Room</h4>
      <Card className="shadow-sm bg-dark text-light">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="roomName">
                  <Form.Label>Room Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={roomData.name}
                    onChange={handleChange}
                    placeholder="Enter room name"
                    required
                    className="bg-secondary text-light"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="roomType">
                  <Form.Label>Room Type</Form.Label>
                  <Form.Select
                    name="type"
                    value={roomData.type}
                    onChange={handleChange}
                    required
                    className="bg-secondary text-light"
                  >
                    <option value="">Select Type</option>
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Suite">Suite</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="roomPrice">
                  <Form.Label>Price per Night ($)</Form.Label>
                  <Form.Control
                    type="number"
                    name="price"
                    value={roomData.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    required
                    className="bg-secondary text-light"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="roomStatus">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="status"
                    value={roomData.status}
                    onChange={handleChange}
                    className="bg-secondary text-light"
                  >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3" controlId="roomFacilities">
              <Form.Label>Facilities</Form.Label>
              <Row>
                {facilitiesOptions.map((facility, index) => (
                  <Col xs={6} md={4} key={index}>
                    <Form.Check
                      type="checkbox"
                      label={facility}
                      value={facility}
                      onChange={handleFacilityChange}
                      className="text-light"
                    />
                  </Col>
                ))}
              </Row>
            </Form.Group>

            <Form.Group className="mb-3" controlId="roomImages">
              <Form.Label>Upload Room Pictures</Form.Label>
              <Form.Control
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="bg-secondary text-light"
              />
              <small className="text-muted">You can upload multiple images.</small>
            </Form.Group>

            <Button variant="primary" type="submit">
              Add Room
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default AddRoomPage;
