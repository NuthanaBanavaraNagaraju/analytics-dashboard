const express = require("express");

const {
  createAnalytics,
  getAnalytics,
  deleteAnalytics
} = require("../controllers/analyticsController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createAnalytics);
router.get("/", protect, getAnalytics);
router.delete("/:id", protect, deleteAnalytics);

module.exports = router;