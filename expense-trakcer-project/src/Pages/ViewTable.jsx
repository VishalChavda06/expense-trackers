import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Table } from "react-bootstrap";
import axios from "axios";
import NavbarComponent from "../components/NavbarComponent";
import Sidebar from "../components/Sidebar";

const ViewTable = () => {
  const [transactions, setTransactions] = useState([]);

  // Fetch all user transactions for admin
  const fetchTransactions = () => {
    axios
      .get("http://localhost:3000/transations")
      .then((res) => {
        if (res.data.status) {
          setTransactions(res.data.data);
        }
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <>
      <NavbarComponent />

      <Container fluid>
        <Row>
          <Col md={3} className="bg-light p-3">
            <Sidebar />
          </Col>

          <Col md={9} className="p-3">
            <Card className="p-4 shadow-sm">
              <h4 className="mb-3">View Expenses</h4>

              <Table bordered hover responsive>
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>User ID</th>
                    <th>Category ID</th>
                    <th>Title</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Payment Mode</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.length > 0 ? (
                    transactions.map((item, index) => (
                      <tr key={item.transaction_id}>
                        <td>{index + 1}</td>
                        <td>{item.user_id}</td>
                        <td>{item.category_id}</td>
                        <td>{item.title}</td>
                        <td>₹ {item.amount}</td>
                        <td className="text-capitalize">{item.type}</td>
                        <td>{item.payment_mode}</td>
                        <td>
                          {new Date(item.transaction_date).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center">
                        No transactions found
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

export default ViewTable;
