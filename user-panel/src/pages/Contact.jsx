import React from "react";
import { Container, Card, Form, Button, Row, Col } from "react-bootstrap";
import UserNavbar from "../components/UserNavbar";

const Contact = () => {
  return (
    <>
      <UserNavbar />

      <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
        <Container className="py-5">
          <Row className="justify-content-center">
            <Col md={8}>
              <Card className="p-5 border-0 shadow-sm">
                <h2 className="fw-bold mb-2">Contact Us</h2>
                <p className="text-muted mb-4">
                  Have a question or feedback? We’d love to hear from you.
                </p>

                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>Your Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="you@example.com"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Your Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder="Write your message here..."
                    />
                  </Form.Group>

                  <Button
                    style={{
                      backgroundColor: "#22c55e",
                      border: "none",
                    }}
                  >
                    Send Message
                  </Button>
                </Form>

                <hr className="my-4" />

                <p className="text-muted mb-1">
                  📧 Email: support@expensetracker.com
                </p>
                <p className="text-muted mb-0">
                  📍 Location: India
                </p>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Contact;
