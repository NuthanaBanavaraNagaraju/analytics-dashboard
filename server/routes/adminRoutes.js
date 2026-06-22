const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const adminMiddleware = require(
  "../middleware/adminMiddleware"
);

const {
  getUsers,
  getAllAnalytics,
} = require(
  "../controllers/adminController"
);

router.get(
  "/users",
  authMiddleware,
  adminMiddleware,
  getUsers
);

router.get(
  "/analytics",
  authMiddleware,
  adminMiddleware,
  getAllAnalytics
);

module.exports = router;