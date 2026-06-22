const Analytics = require("../models/Analytics");

const createAnalytics = async (req, res) => {
  try {
    const { title, category, value } = req.body;

    const analytics = await Analytics.create({
      title,
      category,
      value,
      user: req.user.id
    });

    res.status(201).json(analytics);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getAnalytics = async (req, res) => {
  try {
    const analytics = await Analytics.find({
      user: req.user.id
    });

    res.json(analytics);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const deleteAnalytics = async (req, res) => {
  try {
    await Analytics.findByIdAndDelete(req.params.id);

    res.json({
      message: "Analytics deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createAnalytics,
  getAnalytics,
  deleteAnalytics
};