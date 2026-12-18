const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const moviesPath = path.join(__dirname, "data", "movies.json");

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;",
        '"': "&quot;", "'": "&#39;"
    })[ch]);
}

function getMovies() {
    return JSON.parse(fs.readFileSync(moviesPath, "utf8"));
}

app.get("/", (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>Lab 5 Scenario</title></head>
<body>
<h1>Movie List Management</h1>
<p>Software Development 2 – Lab 5 illustrative example</p>
<p>Student: Nirajan Sah</p>
<p><a href="/scenario">View movie list</a></p>
<p><a href="/api/movies">View movie data (JSON)</a></p>
</body></html>`);
});

app.get("/scenario", (req, res) => {
    try {
        const rows = getMovies().map(movie => `
<tr>
<td>${escapeHtml(movie.id)}</td>
<td>${escapeHtml(movie.title)}</td>
<td>${escapeHtml(movie.genre)}</td>
<td>${escapeHtml(movie.year)}</td>
</tr>`).join("");

        res.send(`<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>Movie List</title>
<style>
body{font-family:Arial,sans-serif;margin:2rem;color:#222}
table{border-collapse:collapse;width:100%;max-width:800px}
th,td{border:1px solid #ccc;padding:10px;text-align:left}
th{background:#17365d;color:white}
tr:nth-child(even){background:#f2f4f7}
</style></head><body>
<h1>Movie List</h1>
<table><thead><tr><th>ID</th><th>Title</th><th>Genre</th><th>Year</th></tr></thead>
<tbody>${rows}</tbody></table>
<p><a href="/">Back to home</a></p>
</body></html>`);
    } catch (error) {
        console.error("Could not load movie data:", error);
        res.status(500).send("Unable to load movie data.");
    }
});

app.get("/api/movies", (req, res) => {
    try {
        res.json(getMovies());
    } catch (error) {
        console.error("Could not load movie data:", error);
        res.status(500).json({ error: "Unable to load movie data." });
    }
});

app.listen(PORT, () => {
    console.log(`Application running at http://127.0.0.1:${PORT}`);
});
