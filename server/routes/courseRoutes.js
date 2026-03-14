const express = require("express");
const router = express.Router();

const {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getMyCourses
} = require("../controllers/courseController");

const upload = require("../middleware/uploadMiddleware");

const { protect } = require("../middleware/authMiddleware");
const instructor = require("../middleware/instructor");

// ================= PUBLIC =================

router.get("/", getCourses);

router.get("/my-courses", protect, instructor, getMyCourses);

router.get("/:id", getCourseById);

// ================= INSTRUCTOR =================

router.post("/", protect, instructor, upload.single("image"), createCourse);

router.put("/:id", protect, instructor, updateCourse);

router.delete("/:id", protect, instructor, deleteCourse);

module.exports = router;