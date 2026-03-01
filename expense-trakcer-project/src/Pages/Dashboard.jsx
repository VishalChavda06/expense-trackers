import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import NavbarComponent from "../components/NavbarComponent";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  return (
    <>
      <NavbarComponent />

      <Container fluid>
        <Row>
          <Col md={3} className="bg-light p-3">
            <Sidebar />
          </Col>

          <Col md={9} className="p-3">
            <Card className="p-3">
              <h4>Dashboard</h4>
              <p>Welcome to Expense Tracker Dashboard</p>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;
