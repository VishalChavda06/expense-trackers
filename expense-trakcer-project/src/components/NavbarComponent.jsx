import React from "react";
import { Navbar, Container, Nav, Badge } from "react-bootstrap";

const NavbarComponent = () => {
  return (
    <Navbar
      bg="dark"
      variant="dark"
      style={{ minHeight: "70px" }}
      className="px-3"
    >
      <Container fluid>
        {/* Left side - App Name */}
        <Navbar.Brand className="fw-bold fs-4 ">
          Expense Tracker
          <div className="fs-6 fw-light text-secondary">
            Track your daily expenses
          </div>
        </Navbar.Brand>

        {/* Right side - User info */}
        <Nav>
          <Nav.Item className="text-white">
            Hello, <strong>User</strong>{" "}
          </Nav.Item>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
