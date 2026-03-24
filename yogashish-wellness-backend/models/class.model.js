import mongoose from "mongoose";

const ClassSchema = new mongoose.Schema({
  name: { type: String, required: true },
  day: { type: String, required: true },
  time: { type: String, required: true },
  level: { type: String, required: true },
  capacity: { type: Number, default: 15 },
  booked: { type: Number, default: 0 },
  location: { type: String, default: "Studio A" },
  description: { type: String },
  instructorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  instructorName: { type: String },
  registeredStudents: { type: Number, default: 0 },
});

const Class = mongoose.model("Class", ClassSchema);
export default Class;
