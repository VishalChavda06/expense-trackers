import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Table, Badge } from "react-bootstrap";
import NavbarComponent from "../components/NavbarComponent";
import Sidebar from "../components/Sidebar";

const UserList = () => {
  const [users, setUsers] = useState([]);

  const getUsers = () => {
     axios
      .get("http://localhost:3000/user")
      .then((res) => {
        if (res.data.status) {
          setUsers(res.data.data);
        }
      })
      .catch((err) => {
        console.error("API Error:", err);
      });
  } 

  useEffect(() => {
    getUsers();
   
  }, []);

  return (
    <>
      {/* Top Navbar */}
      <NavbarComponent />

      <Container fluid>
        <Row>
          {/* Sidebar */}
          <Col md={3} className="bg-light p-3">
            <Sidebar />
          </Col>

          {/* Main Content */}
          <Col md={9} className="p-3">
            <Card className="p-4 shadow-sm border-0">
              <h4 className="mb-4">Users List</h4>

              <Table responsive hover bordered className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length > 0 ? (
                    users.map((user, index) => (
                      <tr key={user.user_id}>
                        <td>{index + 1}</td>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center text-muted">
                        No users found
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default UserList;
