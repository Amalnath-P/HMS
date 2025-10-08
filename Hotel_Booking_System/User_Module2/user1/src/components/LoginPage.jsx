// src/components/LoginPage.jsx
import React, { useState } from "react";
import { Form, Button, Card, Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    role: "user", // default role
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Hardcoded credentials for manager & admin
    const managerCredentials = { email: "manager@hotel.com", password: "manager123" };
    const adminCredentials = { email: "admin@hotel.com", password: "admin123" };

    // Registered user stored in localStorage
    const savedUser = JSON.parse(localStorage.getItem("user"));

    let validUser = false;

    if (credentials.role === "user" && savedUser) {
      validUser =
        savedUser.email === credentials.email &&
        savedUser.password === credentials.password;
    } else if (credentials.role === "manager") {
      validUser =
        credentials.email === managerCredentials.email &&
        credentials.password === managerCredentials.password;
    } else if (credentials.role === "admin") {
      validUser =
        credentials.email === adminCredentials.email &&
        credentials.password === adminCredentials.password;
    }

    if (validUser) {
      // Save logged-in user info in localStorage (for session)
      localStorage.setItem("loggedInUser", JSON.stringify(credentials));

      // ✅ Redirect by role
      if (credentials.role === "manager") {
        navigate("/dash");
      } else if (credentials.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard"); // user
      }
    } else {
      setError("Invalid email, password, or role!");
    }
  };

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <Row className="w-100">
        <Col md={{ span: 6, offset: 3 }}>
          <Card className="shadow p-4 rounded-4">
            <h2 className="text-center mb-4">Login</h2>

            {error && <p className="text-danger text-center">{error}</p>}

            <Form onSubmit={handleSubmit}>
              {/* Role Select */}
              <Form.Group className="mb-3" controlId="role">
                <Form.Label>Select Role</Form.Label>
                <Form.Select
                  name="role"
                  value={credentials.role}
                  onChange={handleChange}
                >
                  <option value="user">User</option>
                  <option value="manager">Hotel Manager</option>
                  <option value="admin">Admin</option>
                </Form.Select>
              </Form.Group>

              {/* Email */}
              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  name="email"
                  value={credentials.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              {/* Password */}
              <Form.Group className="mb-3" controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Password"
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100">
                Login
              </Button>
            </Form>

            <p className="text-center mt-3">
              Don’t have a user account? <a href="/register">Register</a>
            </p>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginPage;
