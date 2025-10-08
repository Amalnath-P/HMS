import React, { useState, useEffect } from "react";
import { Container, Card, Form, Button } from "react-bootstrap";

function CustomerFeedbackPage() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [reviews, setReviews] = useState([]);

  // Load saved feedbacks from localStorage on mount
  useEffect(() => {
    const savedReviews = JSON.parse(localStorage.getItem("customerFeedbacks")) || [];
    setReviews(savedReviews);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newFeedback = {
      id: Date.now(),
      name: name.trim(),   // ✅ always store customer name
      rating,
      feedback,
    };

    const updatedReviews = [...reviews, newFeedback];
    setReviews(updatedReviews);
    localStorage.setItem("customerFeedbacks", JSON.stringify(updatedReviews));

    // Reset form
    setName("");
    setRating(0);
    setFeedback("");
    alert("Thank you for your feedback!");
  };

  return (
    <Container className="mt-4">
      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title>Leave Your Feedback</Card.Title>
          <Form onSubmit={handleSubmit} className="mt-3">
            {/* ✅ Name input */}
            <Form.Group controlId="formName" className="mb-3">
              <Form.Label>Your Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>

            {/* Rating input */}
            <Form.Group controlId="formRating" className="mb-3">
              <Form.Label>Rating</Form.Label>
              <div>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    style={{
                      cursor: "pointer",
                      fontSize: "1.5rem",
                      color: rating >= star ? "gold" : "gray",
                    }}
                    onClick={() => setRating(star)}
                  >
                    ★
                  </span>
                ))}
              </div>
            </Form.Group>

            {/* Feedback input */}
            <Form.Group controlId="formFeedback" className="mb-3">
              <Form.Label>Feedback</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Write your feedback"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                required
              />
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100">
              Submit Feedback
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default CustomerFeedbackPage;
