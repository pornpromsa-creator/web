const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: String,
    price: Number,
    thumbnail: String,
    image: String,
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category"
    },
     instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);