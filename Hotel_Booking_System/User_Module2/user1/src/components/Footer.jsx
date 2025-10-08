import React from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { FaInstagram, FaFacebookF, FaTwitter, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { assets } from "../assets/assets"; // if you have a logo image

const Footer = () => {
  return (
    <footer className="bg-light text-dark pt-5 pb-3" style={{
  background: "linear-gradient(90deg, rgba(178,172,230,1) 0%, rgba(123,123,237,1) 40%, rgba(247,193,243,1) 100%)",
}}
>
      <Container>
        <Row className="mb-4">
          {/* Logo + Description */}
          <Col md={4}>
            <img src={assets.logo} alt="QuickStay Logo" style={{ height: "40px" }} className="mb-3"/>
            <p style={{ maxWidth: "300px" }}>
              Discover the world's most extraordinary places to stay, from boutique hotels to luxury villas and private islands.
            </p>
            <div className="d-flex gap-3 mt-2">
              <FaInstagram size={20} style={{ cursor: "pointer" }} />
              <FaFacebookF size={20} style={{ cursor: "pointer" }} />
              <FaTwitter size={20} style={{ cursor: "pointer" }} />
              <FaLinkedin size={20} style={{ cursor: "pointer" }} />
            </div>
          </Col>

          {/* Company Links */}
          <Col md={2}>
            <h6 className="text-uppercase mb-3">Company</h6>
            <ul className="list-unstyled">
              <li>About</li>
              <li>Careers</li>
              <li>Press</li>
              <li>Blog</li>
              <li>Partners</li>
            </ul>
          </Col>

          {/* Support Links */}
          <Col md={3}>
            <h6 className="text-uppercase mb-3">Support</h6>
            <ul className="list-unstyled">
              <li>Help Center</li>
              <li>Safety Information</li>
              <li>Cancellation Options</li>
              <li>Contact Us</li>
              <li>Accessibility</li>
            </ul>
          </Col>

          {/* Newsletter Subscription */}
          <Col md={3}>
            <h6 className="text-uppercase mb-3">Stay Updated</h6>
            <p>Subscribe to our newsletter for travel inspiration and special offers.</p>
            <Form>
              <InputGroup>
                <Form.Control type="email" placeholder="Your email" />
                <Button variant="primary">
                  <FaArrowRight />
                </Button>
              </InputGroup>
            </Form>
          </Col>
        </Row>

        <hr className="border-secondary" />

        <Row className="pt-3">
          <Col md={6}>
            <p className="mb-0">© 2025 QuickStay. All rights reserved.</p>
          </Col>
          <Col md={6} className="text-md-end">
            <span className="me-3">Privacy</span>
            <span className="me-3">Terms</span>
            <span>Sitemap</span>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
