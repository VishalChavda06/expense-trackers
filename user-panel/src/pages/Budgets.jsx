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

const Budgets = () => {
  const categoryRef = useRef();
  const amountRef = useRef();
  const monthRef = useRef();

  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);

  // Edit modal
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState({
    budget_id: "",
    category_id: "",
    amount: "",
    month: "",
  });

  // FETCH CATEGORIES
  const fetchCategories = () => {
    axios
      .get("http://localhost:3000/category")
      .then((res) => {
        if (res.data.status) {
          setCategories(res.data.data);
        }
      })
      .catch((err) => console.log(err));
  };

  // FETCH BUDGETS
  const fetchBudgets = () => {
    const userId = localStorage.getItem("user_id");
    axios
      .get(`http://localhost:3000/userbudgets/${userId}`)
      .then((res) => {
        if (res.data.status) {
          setBudgets(res.data.data);
        }
      })
      .catch((err) => console.log(err));
  };

  // ADD BUDGET
  const handleSubmit = (e) => {
    e.preventDefault();
    const userId = localStorage.getItem("user_id");

    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("category_id", categoryRef.current.value);
    formData.append("amount", amountRef.current.value);
    formData.append("month", monthRef.current.value);

    axios
      .post("http://localhost:3000/addbudget", formData)
      .then((res) => {
        if (res.data.status) {
          alert(res.data.message);
          fetchBudgets();
          e.target.reset();
        }
      })
      .catch((err) => console.log(err));
  };

  // DELETE BUDGET
  const handleDelete = (item) => {
    if (!window.confirm("Delete this budget?")) return;

    axios
      .delete(`http://localhost:3000/deletebugets/${item.budget_id}`)
      .then((res) => {
        if (res.data.status) {
          alert(res.data.message);
          fetchBudgets();
        }
      })
      .catch((err) => console.error(err));
  };

  // EDIT FLOW
  const handleEditClick = (item) => {
    setEditData({
      budget_id: item.budget_id,
      category_id: item.category_id,
      amount: item.amount,
      month: item.month,
    });
    setShowModal(true);
  };

  const handleUpdate = () => {
    const userId = localStorage.getItem("user_id");

    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("category_id", editData.category_id);
    formData.append("amount", editData.amount);
    formData.append("month", editData.month);

    axios
      .put(
        `http://localhost:3000/updatebudget/${editData.budget_id}`,
        formData
      )
      .then((res) => {
        if (res.data.status) {
          alert(res.data.message);
          setShowModal(false);
          fetchBudgets();
        }
      })
      .catch((err) => console.error(err));
  };

  // =========================
  useEffect(() => {
    fetchCategories();
    fetchBudgets();
  }, []);

  return (
    <>
      <UserNavbar />

      <Container className="mt-4">
        <Row>
          {/* ADD BUDGET */}
          <Col md={4}>
            <Card className="p-4 shadow-sm">
              <h5 className="mb-3">Set Monthly Budget</h5>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Select ref={categoryRef} required>
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option
                        key={cat.category_id}
                        value={cat.category_id}
                      >
                        {cat.category_name} ({cat.type})
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Amount</Form.Label>
                  <Form.Control ref={amountRef} type="number" required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Month</Form.Label>
                  <Form.Control ref={monthRef} type="date" required />
                </Form.Group>

                <Button type="submit" className="w-100" variant="success">
                  Save Budget
                </Button>
              </Form>
            </Card>
          </Col>

          {/* LIST */}
          <Col md={8}>
            <Card className="p-4 shadow-sm">
              <h5 className="mb-3">Your Budgets</h5>

              <Table bordered hover responsive>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Month</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {budgets.map((item, index) => {
                    const cat = categories.find(
                      (c) => c.category_id === item.category_id
                    );

                    return (
                      <tr key={item.budget_id}>
                        <td>{index + 1}</td>
                        <td>{cat?.category_name || "N/A"}</td>
                        <td>₹ {item.amount}</td>
                        <td>{item.month}</td>
                        <td>
                          <Button
                            size="sm"
                            variant="warning"
                            className="me-2"
                            onClick={() => handleEditClick(item)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => handleDelete(item)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* EDIT MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Budget</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Select
              value={editData.category_id}
              onChange={(e) =>
                setEditData({ ...editData, category_id: e.target.value })
              }
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat.category_id} value={cat.category_id}>
                  {cat.category_name} ({cat.type})
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Amount</Form.Label>
            <Form.Control
              type="number"
              value={editData.amount}
              onChange={(e) =>
                setEditData({ ...editData, amount: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Month</Form.Label>
            <Form.Control
              type="date"
              value={editData.month}
              onChange={(e) =>
                setEditData({ ...editData, month: e.target.value })
              }
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleUpdate}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Budgets;
