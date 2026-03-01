import React, { useEffect, useRef, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Table,
  Modal,
} from "react-bootstrap";
import axios from "axios";
import UserNavbar from "../components/UserNavbar";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);

  const [showEdit, setShowEdit] = useState(false);
  const [editData, setEditData] = useState(null);

  const titleRef = useRef();
  const amountRef = useRef();
  const typeRef = useRef();
  const paymentRef = useRef();
  const dateRef = useRef();
  const categoryRef = useRef();

  /*FETCH DATA */

  const fetchTransactions = () => {
    let id = localStorage.getItem("user_id");
    // alert(id);
    axios.get(`http://localhost:3000/user_transations/${id}`).then((res) => {
      if (res.data.status) setTransactions(res.data.data);
    });
  };

  const fetchCategories = () => {
    axios.get("http://localhost:3000/category").then((res) => {
      if (res.data.status) setCategories(res.data.data);
    });
  };

  useEffect(() => {
    fetchTransactions();
    fetchCategories();
  }, []);

  /* ADD TRANSACTION  */

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("user_id", localStorage.getItem("user_id"));
    formData.append("category_id", categoryRef.current.value);
    formData.append("title", titleRef.current.value);
    formData.append("amount", amountRef.current.value);
    formData.append("type", typeRef.current.value);
    formData.append("payment_mode", paymentRef.current.value);
    formData.append("transaction_date", dateRef.current.value);

    axios.post("http://localhost:3000/addtransaction", formData).then((res) => {
      if (res.data.status) {
        // alert(res.data.message);
        fetchTransactions();
      }
    });
  };

  /* DELETE  */

  const handleDelete = (item) => {
    if (!window.confirm(`Delete transaction "${item.title}" ?`)) return;

    axios
      .delete(`http://localhost:3000/deletetransaction/${item.transaction_id}`)
      .then((res) => {
        if (res.data.status) {
          // alert(res.data.message);
          fetchTransactions();
        }
      });
  };

  /* EDIT  */

  const openEditModal = (item) => {
    setEditData(item);
    setShowEdit(true);
  };

  const handleUpdate = () => {
    const formData = new FormData();
    formData.append("user_id", 1);
    formData.append("category_id", editData.category_id);
    formData.append("title", editData.title);
    formData.append("amount", editData.amount);
    formData.append("type", editData.type);
    formData.append("payment_mode", editData.payment_mode);

    axios
      .put(
        `http://localhost:3000/updatetransaction/${editData.transaction_id}`,
        formData
      )
      .then((res) => {
        if (res.data.status) {
          alert(res.data.message);
          setShowEdit(false);
          fetchTransactions();
        }
      });
  };

  /* UI  */

  return (
    <>
      <UserNavbar />

      <Container style={{ marginTop: "80px" }}>
        <Row>
          {/* ADD FORM */}
          <Col md={4}>
            <Card className="p-3 shadow-sm">
              <h5>Add Transaction</h5>

              <Form>
                <Form.Group className="mb-2">
                  <Form.Label>Category</Form.Label>
                  <Form.Select ref={categoryRef}>
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.category_id} value={c.category_id}>
                        {c.category_name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Title</Form.Label>
                  <Form.Control ref={titleRef} />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Amount</Form.Label>
                  <Form.Control ref={amountRef} type="number" />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Type</Form.Label>
                  <Form.Select ref={typeRef}>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Payment</Form.Label>
                  <Form.Select ref={paymentRef}>
                    <option value="ONLINE">Online</option>
                    <option value="CASH">Cash</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control ref={dateRef} type="date" />
                </Form.Group>

                <Button className="w-100" onClick={handleSubmit}>
                  Add Transaction
                </Button>
              </Form>
            </Card>
          </Col>

          {/* LIST */}
          <Col md={8}>
            <Card className="p-3 shadow-sm">
              <h5>Transaction List</h5>

              <Table bordered hover>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Payment</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((item, i) => (
                    <tr key={item.transaction_id}>
                      <td>{i + 1}</td>
                      <td>{item.title}</td>
                      <td>{item.amount}</td>
                      <td>{item.type}</td>
                      <td>{item.payment_mode}</td>
                      <td>
                        {new Date(item.transaction_date).toLocaleDateString()}
                      </td>
                      <td>
                        <Button
                          size="sm"
                          variant="warning"
                          onClick={() => openEditModal(item)}
                        >
                          Edit
                        </Button>{" "}
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleDelete(item)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* EDIT MODAL */}
      <Modal show={showEdit} onHide={() => setShowEdit(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Transaction</Modal.Title>
        </Modal.Header>

        {editData && (
          <Modal.Body>
            <Form.Group className="mb-2">
              <Form.Label>Title</Form.Label>
              <Form.Control
                value={editData.title}
                onChange={(e) =>
                  setEditData({ ...editData, title: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Amount</Form.Label>
              <Form.Control
                type="number"
                value={editData.amount}
                onChange={(e) =>
                  setEditData({ ...editData, amount: e.target.value })
                }
              />
            </Form.Group>
          </Modal.Body>
        )}

        <Modal.Footer>
          <Button onClick={handleUpdate}>Update</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Transactions;
