import React, { useRef, useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import UserNavbar from "../components/UserNavbar";

const Login = () => {
  const email = useRef();
  const password = useRef();
  const navigate = useNavigate();

  const [showForgot, setShowForgot] = useState(false);
  const newPassword = useRef();

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault();

    const formdata = new FormData();
    formdata.append("email", email.current.value);
    formdata.append("password", password.current.value);

    axios.post("http://localhost:3000/login", formdata)
      .then((res) => {
        if (res.data.status) {
          // save user id and login flag
          localStorage.setItem("user_id", res.data.data.user_id);
          localStorage.setItem("islogin","true");
          alert("Login successful ✅");
          navigate("/");
        } else {
          alert(res.data.message);
        }
      });
  };

  // FORGOT PASSWORD
  const handleForgot = (e) => {
    e.preventDefault();

    const formdata = new FormData();
    formdata.append("email", email.current.value);
    formdata.append("new_password", newPassword.current.value);

    axios.put("http://localhost:3000/forgotpassword", formdata)
      .then((res) => {
        alert(res.data.message);
        if (res.data.status) {
          setShowForgot(false);
        }
      });
  };

  return (
    <>
      <UserNavbar />

      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
        <Card className="p-4 shadow-sm" style={{ width: "400px" }}>

          <h4 className="text-center mb-3">
            {showForgot ? "Reset Password" : "Login"}
          </h4>

          {!showForgot ? (
            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" ref={email} required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" ref={password} required />
              </Form.Group>

              <Button type="submit" className="w-100 mb-2">
                Login
              </Button>

              <div className="text-center">
                <span
                  style={{ cursor: "pointer", color: "blue" }}
                  onClick={() => setShowForgot(true)}
                >
                  Forgot Password?
                </span>
              </div>
            </Form>
          ) : (
            <Form onSubmit={handleForgot}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" ref={email} required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>New Password</Form.Label>
                <Form.Control type="password" ref={newPassword} required />
              </Form.Group>

              <Button type="submit" className="w-100 mb-2">
                Reset Password
              </Button>

              <div className="text-center">
                <span
                  style={{ cursor: "pointer", color: "blue" }}
                  onClick={() => setShowForgot(false)}
                >
                  Back to Login
                </span>
              </div>
            </Form>
          )}
        </Card>
      </Container>
    </>
  );
};

export default Login;
