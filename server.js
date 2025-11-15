const express = require("express");
const mysql = require("mysql2");
const app = express();

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "db17012005",          // your MySQL password
    database: "connectdbs"     // your database name
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL!");
    }
});

// Simple API Route
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, results) => {
        if (err) {
            res.send("Error fetching data");
        } else {
            res.json(results);
        }
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));
