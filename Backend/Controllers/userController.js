const db = require("../Config/db");

exports.registerUser = async (req, res) => {
  try {
    const { role, womenOnly } = req.body;

    const uid = req.user.uid;
    const email = req.user.email;

    if (!role || !["rider", "driver"].includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }

    const userData = {
      uid,
      email,
      role,
      womenOnly: womenOnly || false,
      createdAt: new Date(),
    };

    await db.collection("users").doc(uid).set(userData);

    return res.status(201).json({
      message: "User registered successfully",
      user: userData,
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
};