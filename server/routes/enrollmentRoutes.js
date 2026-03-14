const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const Enrollment = require("../models/Enrollment");

router.get("/my-courses", protect, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      userId: req.user._id,
      paymentStatus: "paid"
    }).populate("courseId");
   
    const validEnrollments = enrollments.filter(
      (e) => e.courseId !== null
    );

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
router.post("/", protect, async (req, res) => {
  try {
    const { courseId } = req.body;

    const existing = await Enrollment.findOne({
      userId: req.user._id,
      courseId
    });

    if (existing) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    const enrollment = await Enrollment.create({
      userId: req.user._id,
      courseId,
      paymentStatus: "paid"
    });

    res.status(201).json(enrollment);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;