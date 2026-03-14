const express = require("express");
const router = express.Router();

const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// GET USERS (admin only)
router.get("/", protect, adminOnly, async (req, res) => {

  const users = await User.find().select("-password");

  res.json(users);

});

// MAKE INSTRUCTOR
router.put("/make-instructor/:id", protect, adminOnly, async (req, res) => {

  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.role = "instructor";

  await user.save();

  res.json({ message: "User is now instructor" });

});

module.exports = router;