
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to log incoming request URLs
app.use((req, res, next) => {
    console.log(req.url);
    next();
});

// Personalised homepage
app.get("/", (req, res) => {
    res.send(`
        <h1>Software Development 2</h1>
        <h2>Welcome, Nirajan Sah</h2>
        <p>University of Roehampton</p>
        <p>Lab 4 - Routing Requests</p>
    `);
});

// Fixed route
app.get("/roehampton", (req, res) => {
    res.send("hello roehampton student");
});

// Dynamic route: ID
app.get("/hello/:id", (req, res) => {
    const id = req.params.id;
    res.send(`Hello, your ID is ${id}`);
});

// Dynamic route: username
app.get("/user/:name", (req, res) => {
    const name = req.params.name;
    res.send(`Hello, ${name}`);
});

// Dynamic route: student name and ID
app.get("/student/:name/:id", (req, res) => {
    const name = req.params.name;
    const id = req.params.id;

    res.send(`
        <h2>Student Details</h2>
        <p>Name: ${name}</p>
        <p>ID: ${id}</p>
    `);
});

// Database route:
// Connect this route to the actual db.js and database
// schema provided in the official Lab 4 scaffold.
// Do not invent table or column names.

app.listen(PORT, () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
});
