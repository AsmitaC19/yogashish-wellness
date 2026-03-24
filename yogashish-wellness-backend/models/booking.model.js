// models/Booking.js
import mongoose from "mongoose";
import Student from "../models/student.model.js";
import Class from "../models/class.model.js";
import User from "../models/user.model.js";

const bookingSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  studentName: { type: String, required: true },
  classes: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
  ],
  className: [{ type: String, required: true }],
  instructorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  instructorName: [{ type: String, required: true }],
  day: { type: String, required: true },
  time: { type: String, required: true },
  location: { type: String, required: true },
  status: {
    type: String,
    enum: ["upcoming", "completed", "cancelled"],
    default: "upcoming",
  },
  totalSeats: Number, // total seats for class session
  bookedSeats: Number, // booked seats
});

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
