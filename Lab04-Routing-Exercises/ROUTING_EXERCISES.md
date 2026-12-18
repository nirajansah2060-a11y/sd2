# Lab 4 – Routing Requests: Practical Notes

**Student:** Nirajan Sah  
**University:** University of Roehampton  
**Module:** Software Development 2 (SD2)  
**Laboratory:** Lab 4 – Routing Requests

## 1. Introduction

This document records the practical activities completed during the Routing Requests laboratory. The exercises focus on modifying an existing Node.js and Express application to handle fixed routes, dynamic routes and database requests.

## 2. Before Starting

1. Open the official `node-web-app-scaffolding` project used in Lab 3 in Visual Studio Code.
2. Locate and open `app/app.js`.
3. Start the application using the command specified in Lab 3.
4. Open `http://127.0.0.1:3000` in a browser.
5. Confirm that the original application responds before making changes.
6. Keep a backup of the original application file.

**Important:** Add the new route handlers to the existing Express application. Do not create a second Express application or duplicate imports.

## 3. Homepage

Locate the existing `/` route in `app/app.js`.

Update its response to display the student name:

**Nirajan Sah**

Restart or refresh the application and check that the homepage displays the updated content.

## 4. Fixed Route

Create a fixed route using the following path:

```javascript
/roehampton
```

The route should return:

```text
hello roehampton student
```

Open the route in a browser and check the response.

## 5. Request Logging

Use the following statement inside the appropriate request-handling middleware:

```javascript
console.log(req.url);
```

This displays incoming request URLs in the application terminal and helps identify which routes are being accessed.

## 6. Dynamic Routes

Dynamic routes accept values directly from the URL.

### 6.1 Hello Route

```text
/hello/:id
```

This route accepts a dynamic ID.

Example:

```text
/hello/123
```

### 6.2 User Route

```text
/user/:name
```

This route accepts a username.

Example:

```text
/user/Nirajan
```

### 6.3 Student Route

```text
/student/:name/:id
```

This route accepts both a student name and an ID.

Example:

```text
/student/Nirajan/123
```

The values can be accessed using `req.params`.

## 7. Database Route

The database exercise uses the following route pattern:

```text
/db_test/:id
```

The route should retrieve the matching record from the database and display the person's name in bold.

The implementation must use the database connection and table structure supplied in the official scaffold. The correct SQL query should be based on the actual database schema rather than assumed table or column names.

## 8. Testing

Test the routes using a web browser.

| Route | Testing purpose |
|---|---|
| `/` | Check the personalised homepage |
| `/roehampton` | Check the fixed response |
| `/hello/123` | Check the dynamic ID |
| `/user/Nirajan` | Check the dynamic username |
| `/student/Nirajan/123` | Check the name and ID parameters |
| `/db_test/123` | Check database record retrieval |

The example values should be replaced with appropriate values from the supplied laboratory data where necessary.

## 9. Evidence

The following screenshots are used to document the practical activities:

- `Lab04_01_Personalised_Homepage.png`
- `Lab04_02_Roehampton_Route
