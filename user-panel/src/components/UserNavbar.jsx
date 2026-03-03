import React from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

const UserNavbar = () => {


  const navigate = useNavigate();


  const handlelogout = () => {
    // only clear the login state; keep user_id so that data associated with the user
    // remains available if they log in again later
    localStorage.removeItem("islogin");
    // optionally don't remove user_id so it can be reused
    alert("Logout successful ✅");
    navigate("/login");
  }
  return (
    <Navbar
      expand="lg"
      style={{ backgroundColor: "#1f2933" }}
      variant="dark"
      className="py-3"
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold fs-4"
          style={{ color: "#22c55e" }}
        >
          Expense Tracker
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="text-light">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/about" className="text-light">
              About
            </Nav.Link>
            <Nav.Link as={Link} to="/contact" className="text-light">
              Contact
            </Nav.Link>
            {
              (localStorage.getItem("islogin") == "true") ? (
                <>
                  <Nav.Link as={Link} to="/transactions" className="text-light">Transactions</Nav.Link>
                  <Nav.Link as={Link} to="/budgets" className="text-light">Budgets</Nav.Link>
                </>
              ) : (<span className="text-light"> </span>)
            }

          </Nav>

          {
            (localStorage.getItem("islogin") == "true") ? (
              <Nav>
                <Button
                  as={Link}
                  // to="/login"
                  onClick={handlelogout}
                  variant="outline-light"
                  className="me-2"
                >
                  Logout
                </Button>

              </Nav>
            ) : (
              <Nav>
                <Button
                  as={Link}
                  to="/login"
                  variant="outline-light"
                  className="me-2"
                >
                  Login
                </Button>
                <Button
                  as={Link}
                  to="/register"
                  style={{ backgroundColor: "#22c55e", border: "none" }}
                >
                  Register
                </Button>
              </Nav>
            )
          }
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default UserNavbar;
