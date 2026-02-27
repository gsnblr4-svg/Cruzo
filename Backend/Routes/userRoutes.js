const express = require("express");
const router = express.Router();

const verifyToken = require("../Middleware/authMiddleware");
const { registerUser } = require("../Controllers/userController");

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "User route working" });
});

// Register user (protected)
router.post("/register", verifyToken, registerUser);

module.exports = router;