const express = require('express');
const app = express();
const PORT = 3000;

// Subtask 2.1: JSON Parsing
app.use(express.json());

// Subtask 2.2 & 4.1: Demo Routes
app.get('/success', (req, res) => {
    res.status(200).json({ success: true, message: "Everything is fine!" });
});

app.get('/error', (req, res, next) => {
    // Manually throwing an error to trigger the middleware
    const err = new Error("This is a simulated server error.");
    err.status = 500;
    next(err); 
});

// Subtask 5.2: Handle Unknown Routes (404)
app.use((req, res, next) => {
    const err = new Error("Route not found");
    err.status = 404;
    next(err);
});

// Subtask 3.1 & 4.2: Custom Error Middleware
// Note: It MUST have 4 arguments (err, req, res, next)
app.use((err, req, res, next) => {
    const statusCode = err.status || 500;
    
    console.error(`[Error] ${err.message}`);

    res.status(statusCode).json({
        success: false,
        status: statusCode,
        message: err.message || "Internal Server Error",
        // Only show stack trace in development
        stack: process.env.NODE_ENV === 'development' ? err.stack : {}
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});