import mongoose from "mongoose";

const weeklySchema = new mongoose.Schema({
  day: String,
  className: String,
  completed: Boolean,
});

const yogaPlanSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  level: String,
  duration: String,
  progress: Number,
  goals: [String],
  weeklySchedule: [weeklySchema],
  recommendations: [String],
});

export default mongoose.model("YogaPlan", yogaPlanSchema);
