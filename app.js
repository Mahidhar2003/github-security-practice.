// Testing GitHub CodeQL security scanning
const express = require("express");
const mysql = require("mysql");

const app = express();

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "example",
    database: "test"
});

app.get("/user", (req, res) => {
    const username = req.query.name;

    const query =
        "SELECT * FROM users WHERE name = '" + username + "'";

    connection.query(query, (err, results) => {
        if (err) {
            return res.status(500).send("Database error");
        }

        res.json(results);
    });
});

app.listen(3000);
