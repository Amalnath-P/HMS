import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { FaTimes, FaHotel, FaPhone, FaMapMarkerAlt, FaCity } from "react-icons/fa";

const HotelReg = ({ show, onClose }) => {
  const cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata"];

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    address: "",
    city: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Hotel Registered:", formData);
    onClose(); // close modal after submit
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header className="d-flex justify-content-between align-items-center">
        <Modal.Title>Register Your Hotel</Modal.Title>
        <FaTimes
          style={{ cursor: "pointer" }}
          onClick={onClose}
          className="text-muted"
        />
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          {/* Hotel Name */}
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>
              <FaHotel className="me-2 text-primary" />
              Hotel Name
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Type here"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Phone */}
          <Form.Group className="mb-3" controlId="contact">
            <Form.Label>
              <FaPhone className="me-2 text-success" />
              Phone
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Type here"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Address */}
          <Form.Group className="mb-3" controlId="address">
            <Form.Label>
              <FaMapMarkerAlt className="me-2 text-danger" />
              Address
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Type here"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* City Dropdown */}
          <Form.Group className="mb-3" controlId="city">
            <Form.Label>
              <FaCity className="me-2 text-warning" />
              City
            </Form.Label>
            <Form.Select
              value={formData.city}
              onChange={handleChange}
              required
            >
              <option value="">Select City</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Register Button */}
          <div className="text-end">
            <Button type="submit" variant="primary">
              Register
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default HotelReg;
