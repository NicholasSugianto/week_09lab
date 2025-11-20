require("dotenv").config();

const express = require("express");
const cors = require("cors");
const signupRouter = require("./routes/signup");

const app = express();

// Env
const PORT = process.env.PORT || 3000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "*";

// Middleware
app.use(
  cors({
    origin: ALLOWED_ORIGIN,
    methods: ["GET", "POST", "OPTIONS"],
  })
);

app.use(express.json());

// Simple health check
app.get("/", (req, res) => {
  res.json({ message: "Week09 Signup API is running" });
});

// Routes
app.use("/api/signup", signupRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

// 500 handler
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({ error: "Server Error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Allowed origin: ${ALLOWED_ORIGIN}`);
});
