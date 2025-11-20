const express = require("express");
const router = express.Router();

// In-memory store (reset when server restarts)
let registrations = [];
let currentId = 1;

function validateSignupBody(body) {
  const errors = [];

  const { name, email, password, phone } = body || {};

  if (!name || !name.trim()) errors.push("Name is required");
  if (!email || !email.trim()) {
    errors.push("Email is required");
  } else {
    // very simple email check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errors.push("Email format is invalid");
    }
  }

  if (!password || !password.trim()) {
    errors.push("Password is required");
  } else if (password.length < 4) {
    errors.push("Password should be at least 4 characters");
  }

  if (!phone || !phone.trim()) errors.push("Phone is required");

  return {
    valid: errors.length === 0,
    errors,
  };
}

// POST /api/signup
router.post("/", (req, res, next) => {
  try {
    const { valid, errors } = validateSignupBody(req.body);

    if (!valid) {
      return res.status(400).json({
        ok: false,
        errors,
      });
    }

    const { name, email, password, phone } = req.body;

    const newReg = {
      id: currentId++,
      name,
      email,
      phone,
      // you usually would not send password back, but this is just a lab
      createdAt: new Date().toISOString(),
    };

    registrations.push(newReg);

    res.status(201).json({
      ok: true,
      message: "Signup successful",
      data: newReg,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/signup
router.get("/", (req, res, next) => {
  try {
    res.json({
      total: registrations.length,
      data: registrations,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
