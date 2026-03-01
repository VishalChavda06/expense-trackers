import React, { useEffect, useRef, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Table,
  Modal
} from "react-bootstrap";
import axios from "axios";
import NavbarComponent from "../components/NavbarComponent";
import Sidebar from "../components/Sidebar";

const Category = () => {
  const nameRef = useRef();
  const typeRef = useRef();

  const editNameRef = useRef();
  const editTypeRef = useRef();

  const [categories, setCategories] = useState([]);
  const [showEdit, setShowEdit] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  //  FETCH 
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

  useEffect(() => {
    fetchCategories();
  }, []);

  //  ADD 
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("catname", nameRef.current.value);
    formData.append("cattype", typeRef.current.value);

    axios
      .post("http://localhost:3000/addcategory", formData)
      .then((res) => {
        if (res.data.status) {
          alert(res.data.message);
          fetchCategories();
          e.target.reset();
        }
      })
      .catch((err) => console.log(err));
  };

  //  DELETE 
  const handleDelete = (item) => {
    const confirmDelete = window.confirm(
      `Delete this category?\n\nName: ${item.category_name}\nType: ${item.type}`
    );

    if (!confirmDelete) return;

    axios
      .delete(`http://localhost:3000/deletecategory/${item.category_id}`)
      .then((res) => {
        if (res.data.status) {
          alert(res.data.message);
          fetchCategories();
        }
      })
      .catch((err) => console.log(err));
  };

  //  EDIT 
  const openEditModal = (item) => {
    setSelectedCategory(item);
    setShowEdit(true);
  };

  const handleUpdate = () => {
    const formData = new FormData();
    formData.append("catname", editNameRef.current.value);
    formData.append("cattype", editTypeRef.current.value);

    axios
      .put(
        `http://localhost:3000/updatecategory/${selectedCategory.category_id}`,
        formData
      )
      .then((res) => {
        if (res.data.status) {
          alert(res.data.message);
          setShowEdit(false);
          fetchCategories();
        }
      })
      .catch((err) => console.log(err));
  };

  //  UI 
  return (
    <>
      <NavbarComponent />

      <Container fluid>
        <Row>
          <Col md={3} className="bg-light p-3">
            <Sidebar />
          </Col>

          <Col md={9} className="p-3">
            <Row>
              {/* ADD CATEGORY */}
              <Col md={4}>
                <Card className="p-4 shadow-sm">
                  <h5>Add Category</h5>

                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        ref={nameRef}
                        required
                        placeholder="Category name"
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Type</Form.Label>
                      <Form.Select ref={typeRef} required>
                        <option value="">Select</option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                      </Form.Select>
                    </Form.Group>

                    <Button type="submit" variant="success" className="w-100">
                      Add Category
                    </Button>
                  </Form>
                </Card>
              </Col>

              {/* LIST CATEGORY */}
              <Col md={8}>
                <Card className="p-4 shadow-sm">
                  <h5>Category List</h5>

                  <Table bordered hover responsive>
                    <thead className="table-light">
                      <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {categories.length > 0 ? (
                        categories.map((item, index) => (
                          <tr key={item.category_id}>
                            <td>{index + 1}</td>
                            <td>{item.category_name}</td>
                            <td>{item.type}</td>
                            <td>
                              <Button
                                size="sm"
                                variant="warning"
                                className="me-2"
                                onClick={() => openEditModal(item)}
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
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center">
                            No categories found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>

      {/* EDIT MODAL */}
      <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Category</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                ref={editNameRef}
                defaultValue={selectedCategory?.category_name}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Type</Form.Label>
              <Form.Select
                ref={editTypeRef}
                defaultValue={selectedCategory?.type}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEdit(false)}>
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

export default Category;
