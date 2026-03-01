import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Table } from "react-bootstrap";
import axios from "axios";
import UserNavbar from "../components/UserNavbar";

const Home = () => {
  const isLoggedIn = localStorage.getItem("user_id");

  const [transactions, setTransactions] = useState([]);
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  useEffect(() => {
    if (isLoggedIn) {
      axios.get(`http://localhost:3000/user_transations/${isLoggedIn}`).then((res) => {
        if (res.data.status) {
          setTransactions(res.data.data);

          let inc = 0;
          let exp = 0;

          res.data.data.forEach((item) => {
            if (item.type === "income") inc += Number(item.amount);
            else exp += Number(item.amount);
          });

          setIncome(inc);
          setExpense(exp);
        }
      });
    }
  }, [isLoggedIn]);

  return (
    <>
      <UserNavbar />

      <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
        <Container className="py-5">

          {/* 🔓 NOT LOGGED IN VIEW */}
          {!isLoggedIn && (
            <>
              <Row className="mb-4">
                <Col md={8}>
                  <h1 className="fw-bold">
                    Manage Your Expenses Without Stress
                  </h1>
                  <p className="text-muted fs-5">
                    Expense Tracker helps you track income and expenses,
                    understand spending habits, and stay financially healthy.
                  </p>
                </Col>
              </Row>

              <Row className="g-4">
                <Col md={4}>
                  <Card className="p-4 shadow-sm border-0">
                    Track daily expenses easily
                  </Card>
                </Col>
                <Col md={4}>
                  <Card className="p-4 shadow-sm border-0">
                    Monthly budget planning
                  </Card>
                </Col>
                <Col md={4}>
                  <Card className="p-4 shadow-sm border-0">
                    Clear income & expense reports
                  </Card>
                </Col>
              </Row>
            </>
          )}

          {/* 🔐 LOGGED IN VIEW */}
          {isLoggedIn && (
            <>
              <Row className="g-4 mb-4">
                <Col md={4}>
                  <Card className="p-4 shadow-sm border-0">
                    <h6>Total Income</h6>
                    <h3 className="text-success">₹ {income}</h3>
                  </Card>
                </Col>

                <Col md={4}>
                  <Card className="p-4 shadow-sm border-0">
                    <h6>Total Expense</h6>
                    <h3 className="text-danger">₹ {expense}</h3>
                  </Card>
                </Col>

                <Col md={4}>
                  <Card className="p-4 shadow-sm border-0">
                    <h6>Total Balance</h6>
                    <h3>₹ {income - expense}</h3>
                  </Card>
                </Col>
              </Row>

              <Card className="p-3 border-0 shadow-sm">
                <h5 className="fw-bold mb-3">Transaction History</h5>

                <Table hover responsive>
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Title</th>
                      <th>Amount</th>
                      <th>Type</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((t, i) => (
                      <tr key={t.transaction_id}>
                        <td>{i + 1}</td>
                        <td>{t.title}</td>
                        <td>₹ {t.amount}</td>
                        <td
                          className={
                            t.type === "income"
                              ? "text-success fw-bold"
                              : "text-danger fw-bold"
                          }
                        >
                          {t.type}
                        </td>
                        <td>
                          {new Date(t.transaction_date).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </>
          )}
        </Container>
      </div>
    </>
  );
};

export default Home;
