const express = require("express");
const router = express.Router();

const { getStats } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const { getRevenueChart } = require("../controllers/adminController");
router.get("/revenue-chart", protect, adminOnly, getRevenueChart);

router.get("/stats", protect, adminOnly, getStats);

module.exports = router;