import React from "react";
import { ListGroup } from "react-bootstrap";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <ListGroup>
      <ListGroup.Item as={Link} to="/" action>
        Dashboard
      </ListGroup.Item>

      <ListGroup.Item as={Link} to="/add-category" action>
        Add Category
      </ListGroup.Item>

      <ListGroup.Item as={Link} to="/view-expenses" action>
        View Expenses
      </ListGroup.Item>

      <ListGroup.Item as={Link} to="/user-list" action>
        User List
      </ListGroup.Item>
      <ListGroup.Item as={Link} to="/login" action>
        Logout
      </ListGroup.Item>
    </ListGroup>
  );
};

export default Sidebar;
