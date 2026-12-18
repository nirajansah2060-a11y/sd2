# Lab 4 – Routing Requests

**Student:** Nirajan Sah  
**University:** University of Roehampton  
**Module:** Software Development 2 (SD2)

## 1. Introduction

This laboratory explores how web applications handle HTTP requests using Node.js and Express. It focuses on creating fixed routes, dynamic routes, logging requests and retrieving information through database routes.

## 2. Activities Covered

The following activities are included:

- Running the supplied Node.js application.
- Updating the homepage to display my name.
- Creating a fixed `/roehampton` route.
- Logging incoming request URLs using `console.log(req.url)`.
- Creating a dynamic `/hello/:id` route.
- Creating a dynamic `/user/:name` route.
- Creating a dynamic `/student/:name/:id` route.
- Implementing a database route to retrieve a matching record.

## 3. Routes Implemented

| Route | Purpose |
|---|---|
| `/` | Displays the personalised homepage |
| `/roehampton` | Displays a fixed text response |
| `/hello/:id` | Accepts a dynamic ID |
| `/user/:name` | Accepts a dynamic username |
| `/student/:name/:id` | Accepts a name and ID |
| `/db_test/:id` | Retrieves a matching database record |

## 4. Request Logging

The Express request object provides information about incoming requests. The following statement can be used to display the requested URL in the terminal:

```javascript
console.log(req.url);
```

This helps identify which routes are being accessed during testing.

## 5. Testing

The routes should be tested by entering their URLs in a web browser and checking the responses.

Testing should confirm that:

- The homepage displays the correct student name.
- The fixed route returns the expected message.
- Dynamic routes display the supplied parameters.
- Request URLs appear in the terminal.
- The database route retrieves the correct record.

## 6. Files Included

- `app.js` – Express routing implementation.
- `evidence/` – Screenshots showing the route responses and database testing.

## 7. Reflection

This laboratory helped me understand how Express handles different HTTP requests. I learned how to create fixed and dynamic routes, access URL parameters and log incoming requests. It also improved my understanding of how web applications retrieve information from databases through routes.

## 8. Conclusion

The activities provided practical experience with Express routing and request handling. They also demonstrated how routes can be used to connect users with application functionality and database information.
