const Activity = require("../models/Activity");

// Get Dashboard Statistics
const getActivity = async (req, res) => {
  try {
    let activity = await Activity.findOne();

    if (!activity) {
      activity = await Activity.create({});
    }

    res.status(200).json(activity);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch activity",
    });
  }
};

module.exports = {
  getActivity,
};