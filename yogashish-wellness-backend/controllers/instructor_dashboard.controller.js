import Class from "../models/class.model.js";
import Booking from "../models/booking.model.js";
import Feedback from "../models/feedback.model.js";

export const getDashboardData = async (req, res) => {
  try {
    const { instructorId } = req.params;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const todayName = days[today.getDay()];

    const todaysClasses = await Class.find({ instructorId, day: todayName });

    const bookings = await Booking.find({ instructorId });

    const totalStudentsSet = new Set(
      bookings.map((b) => b.studentId.toString()),
    );

    const totalStudents = totalStudentsSet.size;

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const activeStudentsSet = new Set(
      bookings
        .filter((b) => b.createdAt >= weekAgo)
        .map((b) => b.studentId.toString()),
    );
    const activeStudents = activeStudentsSet.size;

    const avgRecentRatingAgg = await Feedback.aggregate([
      { $match: { instructorId: instructorId, createdAt: { $gte: weekAgo } } },
      { $group: { _id: null, avgRating: { $avg: { $toDouble: "$rating" } } } },
    ]);

    const avgRecentRating =
      Math.round((avgRecentRatingAgg[0]?.avgRating || 0) * 10) / 10;
    const newFeedback = await Feedback.countDocuments({
      instructorId,
      createdAt: { $gte: weekAgo },
    });

    const nextClass = await Class.findOne({ instructorId }).sort({ _id: 1 });

    const recentFeedback = await Feedback.find({ instructorId })
      .sort({ _id: -1 })
      .limit(2);

    res.json({
      todayName,
      todaysClasses: todaysClasses.length,
      completedClasses: todaysClasses.filter((c) => c.date < new Date()).length,
      totalStudents,
      activeStudents,
      avgRecentRating,
      newFeedback,
      nextClass,
      recentFeedback,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
