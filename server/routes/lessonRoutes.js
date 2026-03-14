const express = require("express");
const router = express.Router();

const upload = require("../middleware/videoUpload");

const {
  createLesson,
  getLessonsByCourse
} = require("../controllers/lessonController");

router.post("/", upload.single("video"), createLesson);

router.get("/:courseId", getLessonsByCourse);

module.exports = router;
