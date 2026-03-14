const express = require("express");
const router = express.Router();
const Category = require("../models/Category");
const Course = require("../models/Course");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// GET all categories
router.get("/", async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

// CREATE category
router.post("/", protect, adminOnly, async (req, res) => {
  const { name } = req.body;

  const category = new Category({ name });
  await category.save();

  res.json(category);
});

// UPDATE category
router.put("/:id", protect, adminOnly, async (req, res) => {
  const { name } = req.body;

  const updated = await Category.findByIdAndUpdate(
    req.params.id,
    { name },
    { new: true }
  );

  res.json(updated);
});

// DELETE category (กันลบถ้ามีคอร์สอยู่)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  const courses = await Course.find({ categoryId: req.params.id });

  if (courses.length > 0) {
    return res.status(400).json({
      message: "Cannot delete category with existing courses"
    });
  }

  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: "Category deleted" });
});

module.exports = router;