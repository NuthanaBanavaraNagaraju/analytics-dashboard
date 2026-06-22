const User = require("../models/User");
const Analytics = require("../models/Analytics");

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllAnalytics = async (req, res) => {
  try {
    const analytics = await Analytics.find();

    res.status(200).json(analytics);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getUsers,
  getAllAnalytics,
};