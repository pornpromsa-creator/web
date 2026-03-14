const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },
    paymentStatus: {
      type: String,
      default: "paid"
    },
    amount: Number
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enrollment", enrollmentSchema);