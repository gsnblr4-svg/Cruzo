// backend/routes/authRoutes.js
const express = require("express");
const router = express.Router();
const { signupUser, loginUser } = require("../auth");

// Signup endpoint
router.post("/signup", async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const user = await signupUser(email, password, role);
    res.status(200).json({ success: true, user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Login endpoint
router.post("/login", async (req, res) => {
  const { email } = req.body;
  try {
    const user = await loginUser(email);
    res.status(200).json({ success: true, user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;