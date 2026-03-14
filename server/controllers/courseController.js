const Course = require("../models/Course");


// ================= CREATE =================
exports.createCourse = async (req, res) => {

  try {

    const { title, description, price, categoryId } = req.body;

    const image = req.file ? req.file.filename : null;

    const course = await Course.create({

      title,
      description,
      price,
      image,
      categoryId,
      instructor: req.user._id

    });

    res.status(201).json(course);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};


// ================= GET ALL =================
exports.getCourses = async (req, res) => {

  try {

    const courses = await Course.find()
      .populate("categoryId")
      .populate("instructor", "name");

    res.json(courses);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};


// ================= GET ONE =================
exports.getCourseById = async (req, res) => {

  try {

    const course = await Course.findById(req.params.id)
      .populate("categoryId")
      .populate("instructor", "name");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};


// ================= UPDATE =================
exports.updateCourse = async (req, res) => {

  try {

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    Object.assign(course, req.body);

    if (req.file) {
      course.image = req.file.filename;
    }

    await course.save();

    res.json(course);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};


// ================= DELETE =================
exports.deleteCourse = async (req, res) => {

  try {

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    await course.deleteOne();

    res.json({ message: "Course deleted" });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};


// ================= MY COURSES (Instructor) =================
exports.getMyCourses = async (req, res) => {

  try {

    const courses = await Course.find({
      instructor: req.user._id
    }).populate("categoryId");

    res.json(courses);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};