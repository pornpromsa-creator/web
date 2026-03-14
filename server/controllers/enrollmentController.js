const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// ✅ ซื้อคอร์ส
exports.enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // กันซื้อซ้ำ
    const alreadyEnrolled = await Enrollment.findOne({
      userId: req.user._id,
      courseId
    });

    if (alreadyEnrolled) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    const enrollment = await Enrollment.create({
      userId: req.user._id,
      courseId,
      amount: course.price
    });

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ ดูคอร์สที่ตัวเองซื้อ
exports.myCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      userId: req.user._id
    }).populate("courseId");

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};