import React from "react";
import { Form, Button, Row, Col, InputGroup } from "react-bootstrap";
import { assets, cities } from "../assets/assets";
import { FaCalendarAlt, FaUser } from "react-icons/fa";

const Hero = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${assets.heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
      }}
      className="d-flex flex-column justify-content-center text-white px-4 px-md-5"
    >
      <p
        className="bg-primary bg-opacity-50 px-3 py-1 rounded-pill mt-5 w-auto"
        style={{ display: "inline-block" }}
      >
        The Ultimate Hotel Experience
      </p>

      <h1 className="fw-bold display-5 mt-3" style={{ maxWidth: "500px",color:"black" }}>
        Discover Your Perfect Gateway Destination
      </h1>

      <p className="mt-2" style={{ maxWidth: "550px", fontSize: "1rem",color:"black" }}>
        Unparalleled luxury and comfort await at the world's most exclusive Hotels
        and resorts. Start your journey today.
      </p>

      {/* Search Form */}
      <Form className="bg-white text-dark rounded-3 p-3 p-md-4 mt-4 d-flex flex-column flex-md-row align-items-start gap-3 max-md:mx-auto">
        {/* Destination */}
        <Form.Group as={Col} className="flex-grow-1">
          <Form.Label>
            <img src={assets.calenderIcon} alt="calendar" className="me-2" style={{ height: "16px" }} />
            Destination
          </Form.Label>
          <Form.Control
            list="destinations"
            type="text"
            placeholder="Type here"
            required
          />
          <datalist id="destinations">
            {cities.map((city, idx) => (
              <option value={city} key={idx} />
            ))}
          </datalist>
        </Form.Group>

        {/* Check In */}
        <Form.Group as={Col}>
          <Form.Label>
            <FaCalendarAlt className="me-2" />
            Check In
          </Form.Label>
          <Form.Control type="date" />
        </Form.Group>

        {/* Check Out */}
        <Form.Group as={Col}>
          <Form.Label>
            <FaCalendarAlt className="me-2" />
            Check Out
          </Form.Label>
          <Form.Control type="date" />
        </Form.Group>

        {/* Guests */}
        <Form.Group as={Col}>
          <Form.Label>
            <FaUser className="me-2" />
            Guests
          </Form.Label>
          <Form.Control type="number" min={1} max={4} placeholder="1" />
        </Form.Group>

        {/* Search Button */}
        <div className="d-flex align-items-center mt-2 mt-md-0">
          <Button variant="dark" className="d-flex align-items-center gap-2 px-4 py-2">
            <img src={assets.searchIcon} alt="search" style={{ height: "24px" }} />
            Search
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default Hero;
