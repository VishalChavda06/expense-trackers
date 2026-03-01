import React from "react";
import { Container, Card, Row, Col } from "react-bootstrap";
import UserNavbar from "../components/UserNavbar";

const About = () => {
  return (
    <>
      <UserNavbar />

      <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
        <Container className="py-5">
          <Row className="justify-content-center">
            <Col md={10}>
              <Card className="p-5 border-0 shadow-sm">
                <h2 className="fw-bold mb-3">About Expense Tracker</h2>

                <p className="text-muted fs-5">
                  Expense Tracker is a simple and practical tool designed to
                  help you understand where your money goes.
                </p>

                <p className="text-muted">
                  We believe managing personal finance should not be
                  complicated. That’s why our focus is on clarity, simplicity,
                  and ease of use — no unnecessary features, no confusing
                  charts.
                </p>

                <p className="text-muted">
                  Whether you want to track daily expenses, monthly spending,
                  or just stay aware of your habits, Expense Tracker helps you
                  stay in control.
                </p>

                <hr className="my-4" />

                <Row>
                  <Col md={4}>
                    <h6 className="fw-bold">Simple</h6>
                    <p className="text-muted">
                      Clean interface with only what you need.
                    </p>
                  </Col>

                  <Col md={4}>
                    <h6 className="fw-bold">Secure</h6>
                    <p className="text-muted">
                      Your data stays private and safe.
                    </p>
                  </Col>

                  <Col md={4}>
                    <h6 className="fw-bold">Useful</h6>
                    <p className="text-muted">
                      Helps you build better money habits.
                    </p>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default About;
