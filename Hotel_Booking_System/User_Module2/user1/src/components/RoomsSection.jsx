import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import HotelCard from "./HotelCard";

// Sample hotel data
const rooms = [
  {
    _id: "1",
    image:
      "https://images.unsplash.com/photo-1560448070-9c9c7760ee19?auto=format&fit=crop&w=800&q=80",
    name: "Urbanza Suites",
    city: "New York",
    stars: 5,
    reviews: 200,
    address: "Main Road 123 Street, 23 Colony",
    amenities: ["Room Service", "Mountain View", "Pool Access"],
    price: 399,
  },
  {
    _id: "2",
    image:
      "https://images.unsplash.com/photo-1560448070-9c9c7760ee19?auto=format&fit=crop&w=800&q=80",
    name: "Urbanza Suites",
    city: "New York",
    stars: 5,
    reviews: 200,
    address: "Main Road 123 Street, 23 Colony",
    amenities: ["Room Service", "Mountain View", "Pool Access"],
    price: 299,
  },
  {
    _id: "3",
    image:
      "https://images.unsplash.com/photo-1560448070-9c9c7760ee19?auto=format&fit=crop&w=800&q=80",
    name: "Urbanza Suites",
    city: "Los Angeles",
    stars: 5,
    reviews: 200,
    address: "Sunset Boulevard 42",
    amenities: ["Free WiFi", "Free Breakfast", "Room Service"],
    price: 249,
  },
];

const cities = ["New York", "Los Angeles", "Chicago"];

const RoomsSection = () => {
  const [selectedCity, setSelectedCity] = useState("");

  // Filter rooms based on selected city
  const filteredRooms = selectedCity
    ? rooms.filter((room) => room.city === selectedCity)
    : rooms;

  return (
    <Container className="py-5">
      <Row>
        {/* Rooms Column */}
        <Col lg={9}>
          <h2 className="mb-3">Hotel Rooms</h2>
          <p className="mb-4 text-muted">
            Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.
          </p>
          <Row className="g-4">
            {filteredRooms.map((room) => (
              <Col key={room._id} xs={12}>
                <HotelCard room={room} />
              </Col>
            ))}
          </Row>
        </Col>

        {/* Filter Sidebar */}
        <Col lg={3}>
          <h4>Filter Hotels</h4>
          <Form>
            <Form.Group className="mb-3" controlId="filterCity">
              <Form.Label>City</Form.Label>
              <Form.Select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                <option value="">All Cities</option>
                {cities.map((city, idx) => (
                  <option key={idx} value={city}>
                    {city}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            {/* Price Filter (optional) */}
            {/* <Form.Group className="mb-3">
              <Form.Label>Max Price</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter max price"
              />
            </Form.Group> */}

            <Button
              variant="primary"
              className="w-100"
              onClick={() => setSelectedCity("")}
            >
              Reset Filters
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default RoomsSection;
