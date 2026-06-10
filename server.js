const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Arshin@2007",
  database: "portfolioDB"
});

db.connect((err) => {
  if (err) {
    console.error("Database Connection Failed:", err);
    return;
  }
  console.log("MySQL Connected");
});

app.get("/", (req, res) => {
  res.send("Server Working");
});

app.get("/projects", (req, res) => {
  const sql = "SELECT * FROM projects";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }

    console.log(results);

    res.json(results);
  });
});

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  const sql =
    "INSERT INTO contact (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        success: false,
        message: "Failed to insert contact"
      });
    }

    res.status(201).json({
      success: true,
      message: "Contact saved successfully",
      id: result.insertId
    });
  });
});

app.get("/contacts", (req, res) => {
  const sql = "SELECT * FROM contact ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch contacts"
      });
    }

    res.json(results);
  });
});

app.get("/contacts/:id", (req, res) => {
  const sql = "SELECT * FROM contact WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch contact"
      });
    }

    res.json(result);
  });
});

app.put("/contacts/:id", (req, res) => {
  const { name, email, message } = req.body;

  const sql =
    "UPDATE contact SET name=?, email=?, message=? WHERE id=?";

  db.query(
    sql,
    [name, email, message, req.params.id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          success: false,
          message: "Failed to update contact"
        });
      }

      res.json({
        success: true,
        message: "Contact updated successfully"
      });
    }
  );
});

app.delete("/contacts/:id", (req, res) => {
  const sql = "DELETE FROM contact WHERE id=?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        success: false,
        message: "Failed to delete contact"
      });
    }

    res.json({
      success: true,
      message: "Contact deleted successfully"
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});