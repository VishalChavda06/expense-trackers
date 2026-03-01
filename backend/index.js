const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const multer = require("multer");

const app = express();
const upload = multer();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// DATABASE CONNECTION
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "expence_tracker",
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ MySQL Connected!");
});

// GET APIs

app.get("/user", (req, res) => {
  db.query("SELECT * FROM tbl_user", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ status: true, data: results });
  });
});

app.get("/admin", (req, res) => {
  db.query("SELECT * FROM tbl_admin", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ status: true, data: results });
  });
});

app.get("/category", (req, res) => {
  db.query("SELECT * FROM tbl_category", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ status: true, data: results });
  });
});

app.get("/transations", (req, res) => {
  db.query("SELECT * FROM tbl_transations", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ status: true, data: results });
  });
});



app.get("/user_transations/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM tbl_transations WHERE user_id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ status: true, data: results });
  });
});



app.get("/budgets", (req, res) => {
  db.query("SELECT * FROM ", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ status: true, data: results });
  });
});

app.get("/userbudgets/:id", (req, res) => {
  const { id } = req.params;
  db.query(
    "SELECT * FROM tbl_budgets WHERE user_id = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, data: results });
    }
  );
});

// JOIN APIs (IMPORTANT)

app.get("/budgets-with-category", (req, res) => {
  const sql = `
    SELECT b.*, c.category_name, c.type
    FROM tbl_budgets b
    JOIN tbl_category c ON b.category_id = c.category_id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ status: true, data: results });
  });
});

app.get("/transactions-with-category", (req, res) => {
  const sql = `
    SELECT t.*, c.category_name, c.type AS category_type
    FROM tbl_transations t
    JOIN tbl_category c ON t.category_id = c.category_id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ status: true, data: results });
  });
});

// POST APIs

// Add Category
app.post("/addcategory", upload.none(), (req, res) => {
  const { catname, cattype } = req.body;
  if (!catname || !cattype)
    return res.json({ status: false, message: "All fields required" });

  db.query(
    "INSERT INTO tbl_category (category_name, type) VALUES (?,?)",
    [catname, cattype],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, message: "Category Added Successfully" });
    }
  );
});

// Add Transaction
app.post("/addtransaction", upload.none(), (req, res) => {
  const { user_id, category_id, title, amount, type, payment_mode } = req.body;

  db.query(
    `INSERT INTO tbl_transations 
     (user_id, category_id, title, amount, type, payment_mode)
     VALUES (?,?,?,?,?,?)`,
    [user_id, category_id, title, amount, type, payment_mode],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, message: "Transaction Added Successfully" });
    }
  );
});

// Add Budget
app.post("/addbudget", upload.none(), (req, res) => {
  const { user_id, category_id, month, amount } = req.body;

  db.query(
    `INSERT INTO tbl_budgets (user_id, category_id, month, amount)
     VALUES (?,?,?,?)`,
    [user_id, category_id, month, amount],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, message: "Budget Added Successfully" });
    }
  );
});

// Add User
app.post("/adduser", upload.none(), (req, res) => {

  const {
    username,
    email,
    phone,
    password
  } = req.body;

  const sql = `
    INSERT INTO tbl_user 
    (username, email, phone, password) 
    VALUES (?,?,?,?)
  `;

  db.query(
    sql,
    [username, email, phone, password],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });

      res.json({
        status: true,
        message: "User Registered Successfully",
        data: results.insertId,
      });
    }
  );
});

// Add Admin
app.post("/addadmin", upload.none(), (req, res) => {

  const {
    adminname,
    email,
    phone,
    password
  } = req.body;

  const sql = `
    INSERT INTO tbl_admin 
    (adminname, email, phone, password) 
    VALUES (?,?,?,?)
  `;

  db.query(
    sql,
    [adminname, email, phone, password],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });

      res.json({
        status: true,
        message: "Admin Created Successfully",
        data: results
      });
    }
  );
});

// UPDATE APIs

app.put("/updatecategory/:id", upload.none(), (req, res) => {
  const { catname, cattype } = req.body;
  const { id } = req.params;

  db.query(
    `UPDATE tbl_category SET category_name=?, type=? WHERE category_id=?`,
    [catname, cattype, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, message: "Category Updated Successfully" });
    }
  );
});

app.put("/updatebudget/:id", upload.none(), (req, res) => {
  const { user_id, category_id, month, amount } = req.body;
  const { id } = req.params;

  db.query(
    `UPDATE tbl_budgets SET user_id=?, category_id=?, month=?, amount=? 
     WHERE budget_id=?`,
    [user_id, category_id, month, amount, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, message: "Budget Updated Successfully" });
    }
  );
});

app.put("/updatetransaction/:id", upload.none(), (req, res) => {
  const { user_id, category_id, title, amount, type, payment_mode } = req.body;
  const { id } = req.params;

  db.query(
    `UPDATE tbl_transations 
     SET user_id=?, category_id=?, title=?, amount=?, type=?, payment_mode=? 
     WHERE transaction_id=?`,
    [user_id, category_id, title, amount, type, payment_mode, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, message: "Transaction Updated Successfully" });
    }
  );
});

// DELETE APIs
app.delete("/deletecategory/:id", (req, res) => {
  db.query(
    "DELETE FROM tbl_category WHERE category_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, message: "Category Deleted Successfully" });
    }
  );
});

app.delete("/deletetransaction/:id", (req, res) => {
  db.query(
    "DELETE FROM tbl_transations WHERE transaction_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, message: "Transaction Deleted Successfully" });
    }
  );
});


app.delete("/deletebudget/:id", deleteBudget);
app.delete("/deletebugets/:id", deleteBudget);

function deleteBudget(req, res) {
  db.query(
    "DELETE FROM tbl_budgets WHERE budget_id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ status: true, message: "Budget Deleted Successfully" });
    }
  );
}


app.post("/login", upload.none(), (req, res) => {

  const email = req.body.email;
  const password = req.body.password;

  // Simple validation
  if (!email || !password) {
    return res.json({
      status: false,
      message: "Email and Password required"
    });
  }

  const sql =
    "SELECT * FROM tbl_user WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {

    if (err) {
      return res.json({
        status: false,
        message: "Server error"
      });
    }

    // ✅ Login success
    if (results.length > 0) {
      res.json({
        status: true,
        message: "Login Successful",
        data: results[0]   // user info
      });
    }
    // ❌ Wrong email or password
    else {
      res.json({
        status: false,
        message: "Invalid Email or Password"
      });
    }
  });
});
app.put("/forgotpassword", upload.none(), (req, res) => {
  const { email, new_password } = req.body;

  if (!email || !new_password) {
    return res.json({
      status: false,
      message: "Email and new password required"
    });
  }

  const checkSql = "SELECT * FROM tbl_user WHERE email = ?";

  db.query(checkSql, [email], (err, results) => {
    if (err) {
      return res.json({ status: false, message: "Server error" });
    }

    if (results.length === 0) {
      return res.json({
        status: false,
        message: "Email not found"
      });
    }

    const updateSql =
      "UPDATE tbl_user SET password = ? WHERE email = ?";

    db.query(updateSql, [new_password, email], (err) => {
      if (err) {
        return res.json({ status: false, message: "Update failed" });
      }

      res.json({
        status: true,
        message: "Password reset successfully"
      });
    });
  });
});


app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
