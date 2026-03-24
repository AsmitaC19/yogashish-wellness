import Student from "../models/student.model.js";
import Booking from "../models/booking.model.js";
import UserMembership from "../models/userMembership.model.js";

export const getUpcomingClasses = async (req, res) => {
  const { id: studentId } = req.params;

  if (!studentId) {
    return res.status(400).json({ message: "Missing student ID" });
  }

  try {
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const now = new Date();
    const todayIndex = now.getDay();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const bookings = await Booking.find({
      studentId: studentId,
    });

    const upcomingClasses = bookings.filter((b) => {
      const classDay = b.day.trim();
      const classDayIndex = daysOfWeek.indexOf(classDay);
      if (classDayIndex === -1) return false;

      if (classDayIndex > todayIndex) return true;

      if (classDayIndex === todayIndex) {
        const [startTimeStr] = b.time.split(" to ").map((s) => s.trim());
        const [timePart, meridiem] = startTimeStr.split(" ");
        let [hours, minutes] = timePart.split(":").map(Number);
        if (meridiem.toUpperCase() === "PM" && hours !== 12) hours += 12;
        if (meridiem.toUpperCase() === "AM" && hours === 12) hours = 0;
        const startMinutes = hours * 60 + minutes;
        return startMinutes >= currentMinutes;
      }

      return false;
    });

    if (upcomingClasses.length > 0) {
      res.json({
        count: upcomingClasses.length,
        nextClass: upcomingClasses[0],
      });
    } else {
      res.json({
        count: 0,
        nextClass: null,
      });
    }
  } catch (err) {
    console.error("Error fetching upcoming classes:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getActiveBookings = async (req, res) => {
  const studentId = req.params.id;
  try {
    const count = await Booking.countDocuments({
      studentId: studentId,
      status: "upcoming",
    });
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getCompletedClasses = async (req, res) => {
  const studentId = req.params.id;
  try {
    const count = await Booking.countDocuments({
      student: studentId,
      status: "completed",
    });
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getYogaPlan = async (req, res) => {
  const studentId = req.params.id;

  try {
    const student = await UserMembership.findOne({
      userId: studentId,
    })
      .sort({ createdAt: -1 })
      .populate("membershipId");

    if (!student) {
      return res.status(404).json({ message: "No plan found" });
    }

    res.json({
      planName: student.planName || student.membershipId?.name,
      status: student.status,
      remainingClasses: student.remainingClasses,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getNextClass = async (req, res) => {
  const studentId = req.params.id;
  try {
    const nextClass = await Booking.findOne({
      student: studentId,
      date: { $gte: new Date() },
    })
      .sort({ date: 1 })
      .populate("class instructor");

    if (!nextClass) return res.json(null);

    res.json({
      name: nextClass.class.name,
      time: nextClass.date,
      instructor: nextClass.instructor.name,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getProgress = async (req, res) => {
  const { studentId } = req.params;

  try {
    const pastWeek = new Date();
    pastWeek.setDate(pastWeek.getDate() - 7);

    const classesThisWeek = await Booking.countDocuments({
      student: studentId,
      status: "completed",
      date: { $gte: pastWeek },
    });

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({
      streak: student.streak || 0,
      classesThisWeek,
      levelUp: student.nextLevel || "Keep going!",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
