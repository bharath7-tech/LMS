const express = require("express");
const connectDB = require("./config/db");

const app = express();

const PORT = 5000;

// Connect MongoDB
connectDB();

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "LMS Backend Server is Running!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});