import React, { useRef } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import UserNavbar from "../components/UserNavbar";

const Register = () => {
  const name = useRef();
  const email = useRef();
  const phone = useRef();
  const password = useRef();

  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();

    const formdata = new FormData();
    formdata.append("username", name.current.value);
    formdata.append("email", email.current.value);
    formdata.append("phone", phone.current.value);
    formdata.append("password", password.current.value);

    axios
      .post("http://localhost:3000/adduser", formdata)
      .then((res) => {
        if (res.data.status) {
          alert(res.data.message);

          console.log(res.data.data);
          // The backend may return an object containing user_id. Extract it explicitly
          const id = res.data.data.user_id || res.data.data.id || res.data.data;
          localStorage.setItem("user_id", id);
          localStorage.setItem("islogin","true");
          
          navigate("/");
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <>
      <UserNavbar />

      <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
        <Container className="d-flex justify-content-center align-items-center">
          <Card className="p-4 shadow-sm" style={{ width: "400px", marginTop: "60px" }}>
            <h3 className="fw-bold text-center mb-2">Create Account</h3>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control ref={name} required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control ref={email} type="email" required />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control ref={phone} required />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Password</Form.Label>
                <Form.Control ref={password} type="password" required />
              </Form.Group>

              <Button type="submit" className="w-100" style={{ backgroundColor: "#22c55e", border: "none" }}>
                Register
              </Button>
            </Form>

            <div className="text-center mt-3">
              Already have an account?{" "}
              <Link to="/login" style={{ color: "#22c55e" }}>Login</Link>
            </div>
          </Card>
        </Container>
      </div>
    </>
  );
};

export default Register;
