import Class from "../models/class.model.js";
import Booking from "../models/booking.model.js";
import UserMembership from "../models/userMembership.model.js";

export const getClasses = async (req, res) => {
  try {
    const classes = await Class.find().sort({ day: 1, time: 1 });
    res.json(classes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const getClassesByInstructor = async (req, res) => {
  try {
    const { instructorId } = req.params;

    const classes = await Class.find({ instructorId }).sort({
      date: 1,
      time: 1,
    });

    res.json(classes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch classes" });
  }
};

export const addClass = async (req, res) => {
  try {
    const { name, day, time, level, capacity, location } = req.body;
    if (!name || !day || !time || !level || !capacity || !location) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const newClass = new Class({ ...req.body });
    await newClass.save();
    res.status(201).json(newClass);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const updateClass = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedClass = await Class.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.json(updatedClass);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const deleteClass = async (req, res) => {
  try {
    const { id } = req.params;
    await Class.findByIdAndDelete(id);
    res.json({ message: "Class deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const bookClass = async (req, res) => {
  const { studentId, studentName } = req.body;
  const { id } = req.params;

  try {
    const yogaClass = await Class.findById(id);
    if (!yogaClass) return res.status(404).json({ message: "Class not found" });

    if (yogaClass.registeredStudents >= yogaClass.capacity)
      return res.status(400).json({ message: "Class is full" });

    const existingBooking = await Booking.findOne({
      studentId,
      studentName,
      classes: yogaClass._id,
      status: "upcoming",
    });
    if (existingBooking)
      return res.status(400).json({ message: "Already booked this class" });

    yogaClass.registeredStudents += 1;
    yogaClass.booked = yogaClass.registeredStudents;
    await yogaClass.save();

    const booking = new Booking({
      studentId,
      studentName,
      classes: yogaClass._id,
      className: yogaClass.name,
      instructorId: yogaClass.instructorId,
      instructorName: yogaClass.instructorName,
      day: yogaClass.day,
      time: yogaClass.time,
      location: yogaClass.location,
    });
    await booking.save();

    const subscription = await UserMembership.findOne({
      userId: studentId,
      status: "active",
    });

    let remainingClasses = "unlimited";

    if (subscription) {
      if (subscription.remainingClasses !== "unlimited") {
        if (subscription.remainingClasses <= 0)
          return res.status(400).json({ message: "No remaining classes left" });

        subscription.remainingClasses -= 1;
        await subscription.save();
      }
      remainingClasses = subscription.remainingClasses;
    }

    res.json({
      message: "Class booked successfully",
      booking,
      remainingClasses,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getBookings = async (req, res) => {
  const { studentId } = req.params;
  try {
    const bookings = await Booking.find({ studentId, status: "upcoming" })
      .populate("classes")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
