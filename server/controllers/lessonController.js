const Lesson = require("../models/Lesson");

exports.createLesson = async (req, res) => {

  try {

    const { title, content, courseId } = req.body;

    const video = req.file ? req.file.filename : null;

    const lesson = await Lesson.create({
      title,
      content,
      video,
      courseId
    });

    res.json(lesson);

  } catch (error) {

    console.log(error);
    res.status(500).json({ message: error.message });

  }

};
exports.getLessonsByCourse = async (req, res) => {

  try {

    const lessons = await Lesson.find({
      courseId: req.params.courseId
    });

    res.json(lessons);

  } catch (error) {

    console.log(error);
    res.status(500).json({ message: error.message });

  }

};
