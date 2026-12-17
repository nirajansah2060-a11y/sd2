# Lab 04 – Routing Requests: Practical Notes

**Student:** Nirajan Sah

## Before you start
1. Open the official `node-web-app-scaffolding` project from Lab 03 in Visual Studio Code.
2. Find and open `app/app.js`.
3. Start the application using the command required by the Full Stack lab.
4. Open `http://127.0.0.1:3000` and confirm the starter application responds before changing anything.
5. Keep a copy of the original file so you can recover if needed.

The examples below use Express-style route handlers. Add them to the existing application in the appropriate place, following the structure already present in the scaffold. Do not paste duplicate imports or create a second Express app.

## 1. Homepage
The lab asks you to change the homepage response so it displays your name. Find the existing `/` route in `app/app.js` and update its response to include:

```javascript
res.send("Hello Nirajan Sah");
```

Use the existing route's callback and response method if the scaffold is structured differently.

Test: `http://127.0.0.1:3000/`

## 2. Roehampton route
Add a route for `/roehampton` that responds with the requested text:

```javascript
app.get("/roehampton", (req, res) => {
  res.send("hello roehampton student");
});
```

Test: `http://127.0.0.1:3000/roehampton`

## 3. Log the requested URL
Inside the relevant request handler (or middleware, as directed by your lab sheet), add:

```javascript
console.log(req.url);
```

Restart or refresh the app as required, visit more than one route, and observe the terminal output.

## 4. Dynamic hello route
Add a route with an `id` parameter:

```javascript
app.get("/hello/:id", (req, res) => {
  res.send(`Hello ${req.params.id}`);
});
```

Test with an example such as: `http://127.0.0.1:3000/hello/123`

## 5. User route
Add a route with a `name` parameter:

```javascript
app.get("/user/:name", (req, res) => {
  res.send(`Hello ${req.params.name}`);
});
```

Test with: `http://127.0.0.1:3000/user/Nirajan`

## 6. Student route
Add a route with both `name` and `id` parameters:

```javascript
app.get("/student/:name/:id", (req, res) => {
  res.send(`Student name: ${req.params.name}; Student ID: ${req.params.id}`);
});
```

Test with an example such as: `http://127.0.0.1:3000/student/Nirajan/123`

Use your own actual student ID if the lab requires it. Do not invent a student ID.

## 7. Database route – `/db_test/:id`
The lab asks you to retrieve the matching database record using the ID in the URL and display the requested person's name in bold.

Important: the exact table name, column names, database library and query method must match the SQL file and `services/db.js` supplied in the official scaffold/lab. Those details are not specified in this notes file, so do not copy a guessed SQL query. Inspect the supplied schema and existing `/db_test` route first, then adapt the route using a parameterised query (not string concatenation).

Expected behaviour:
- Read the ID from `req.params.id`.
- Query the supplied database for the matching record.
- Handle database errors.
- Handle the case where no matching record exists.
- On success, return the person's name in bold HTML, using the real column returned by the supplied schema.

Test with an ID that actually exists in the supplied database.

## Suggested evidence screenshots
Save genuine screenshots in `Evidence/`:
- `01-starter-homepage.png` – initial scaffold homepage before edits.
- `02-personalised-homepage.png` – homepage showing your name.
- `03-roehampton-route.png` – `/roehampton` response.
- `04-request-url-terminal.png` – terminal showing logged request URLs.
- `05-dynamic-hello-route.png` – `/hello/:id` route response.
- `06-user-route.png` – `/user/:name` route response.
- `07-student-route.png` – `/student/:name/:id` route response.
- `08-database-route.png` – successful `/db_test/:id` response showing the matching name in bold.

Your assessment brief requires at least two screenshots per lab sheet. Follow any more specific evidence instructions in the classroom sheet. Never use example screenshots as evidence.

## Completion checklist
- [ ] Opened the official scaffold's `app/app.js`.
- [ ] Confirmed the starter homepage works.
- [ ] Updated the homepage to show my name.
- [ ] Added and tested `/roehampton`.
- [ ] Logged request URLs and checked terminal output.
- [ ] Added and tested `/hello/:id`.
- [ ] Added and tested `/user/:name`.
- [ ] Added and tested `/student/:name/:id`.
- [ ] Inspected the supplied database schema.
- [ ] Added and tested `/db_test/:id` using the actual schema.
- [ ] Saved genuine screenshots.
