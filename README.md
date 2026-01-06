## Day 7: Express.js Deep Dive

### Theoretical Questions

1. What is Express.js? Why use it over plain Node.js?
--> Express.js is a minimal, flexible web framework built on top of Node.js that simplifies building APIs and web servers.

Why Express over plain Node.js?
Routing system (GET, POST, etc.)
Middleware support.
Cleaner request/response handling.
Built-in error handling pattern.
Faster development, less boilerplate.
Node.js = engine, Express = framework.

2. What is middleware in Express? Explain the middleware chain.
--> Middleware is a function that runs between request and response.
(req, res, next) => {}

Middleware chain:
Request enters app.
Middleware executes in order.
Each middleware decides:
next() → continue.
res.send() → end response.
next(err) → go to error middleware.

3. What are the different types of middleware (application-level, router-level, error-handling)?
--> Application-level
app.use(middleware)
Router-level
router.use(middleware)
Built-in
express.json()
express.static()
Third-party
morgan, cors
Error-handling
(err, req, res, next)

4. How does error handling work in Express?
Errors are passed using next(err).
Express looks for middleware with 4 parameters.
Centralized error handling.

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

5. Difference between app.use() and app.all().
--> app.use - 1. Works for all HTTP methods.
2. Used for middleware.
3. Can match partial paths.

app.all - 1. Works for a specific route.
2. Used for route handling.
3. Matches exact route.

6. Explain routing in Express. How do route parameters work?
--> app.get("/users/:id", (req, res) => {
  console.log(req.params.id);
});
:id is a route parameter
Accessible via req.params

7. What are route handlers vs middleware?
--> Route Handler - 1. Final response.
2. Ends request.
3. HTTP-method specific.

Middleware- 1. Pre/Post processing.
2. Can pass control.
3. Method-agnostic.

8. How do you handle file uploads in Express?
--> Using multer:

const multer = require("multer");
const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("file"), (req, res) => {
  res.send("File uploaded");
});

9. What is morgan? What logging strategies would you implement?
--> Morgan = HTTP request logger.
app.use(morgan("combined"));
Production logging strategy:
Request logs → Morgan.
Error logs → Winston.
Separate error log files.
Mask sensitive data.

10. How would you structure a large Express application?
--> src/
 ├─ controllers/
 ├─ routes/
 ├─ models/
 ├─ middleware/
 ├─ utils/
 ├─ config/
 └─ app.js
 