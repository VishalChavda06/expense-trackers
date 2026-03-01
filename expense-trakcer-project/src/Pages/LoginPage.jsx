import React, { useRef } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const LoginPage = () => {
  const email = useRef();
  const password = useRef();

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // stop page reload

    const formdata = new FormData();
    formdata.append("email", email.current.value);
    formdata.append("password", password.current.value);

    axios
      .post("http://localhost:3000/login", formdata)
      .then((res) => {
        if (res.data.status) {
          alert("Login successful ✅");

          // save user id
          localStorage.setItem("user_id", res.data.data.id);

          // move to home page
          navigate("/");
        } else {
          alert("Invalid email or password ❌");
        }
      })
      .catch((err) => {
        console.error("Login error:", err);
      });
  };

  return (
    <Container className="mt-5 d-flex justify-content-center">
      <Card className="p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Login</h3>

        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              ref={email}
              type="email"
              placeholder="Enter email"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              ref={password}
              type="password"
              placeholder="Enter password"
            />
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100">
            Login
          </Button>
        </Form>

        <div className="text-center mt-3">
          Don’t have an account? <Link to="/register">Register</Link>
        </div>
      </Card>
    </Container>
  );
};

export default LoginPage;
 