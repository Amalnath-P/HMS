import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import "../components/Style.css";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo authentication
    if (email === "admin@hotel.com" && password === "admin123") {
      alert("✅ Login Successful!");
      setError("");
      // redirect to dashboard/profile here
    } else {
      setError("❌ Invalid email or password!");
    }
  };

  return (
    <div>
    <Container fluid className="d-flex justify-content-center align-items-center vh-100 " style={{
      width:"800px",
      marginLeft:0,
      backgroundColor:"transparent"
    }}>
      <Row>
        <Col>
          <Card className="shadow-lg p-4" style={{ width: "400px", borderRadius: "12px" }}>
            <h3 className="text-center mb-4"style={{color:"red"}}>Admin Panel Login</h3>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleLogin}>
              <Form.Group controlId="formBasicEmail" className="mb-3">
                <Form.Label>Email address</Form.Label>
                <Form.Control 
                  type="email" 
                  placeholder="Enter email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required
                />
              </Form.Group>

              <Form.Group controlId="formBasicPassword" className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control 
                  type="password" 
                  placeholder="Password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required
                />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100" href="/">
                Login
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container></div>
  );
};

export default AdminLogin;
