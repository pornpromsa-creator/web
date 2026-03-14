const express = require("express");
const router = express.Router();
const stripe = require("stripe")(process.env.STRIPE_SECRET);
const { protect } = require("../middleware/authMiddleware");
const Course = require("../models/Course");

router.post("/checkout", protect, async (req, res) => {
  try {
    const course = await Course.findById(req.body.courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "thb",
            product_data: {
              name: course.title
            },
            unit_amount: course.price * 100
          },
          quantity: 1
        }
      ],
      success_url: "http://localhost:3000/success",
      cancel_url: "http://localhost:3000"
    });

    res.json({ url: session.url });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Payment error" });
  }
});
console.log("STRIPE KEY:", process.env.STRIPE_SECRET);

module.exports = router;