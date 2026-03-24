// import mongoose from 'mongoose';

// const StudentSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true },
//   classes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Class' }],
//   present: { type: Boolean, default: false },
// });

// const Student = mongoose.model('Student', StudentSchema);
// export default Student;
// import mongoose from 'mongoose';

// const StudentSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   classes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Class' }],
//   present: { type: Boolean, default: false },
//   planStatus: { type: String, default: 'Active' },
//   level: { type: String, default: 'Beginner' },
//   streak: { type: Number, default: 0 },
//   nextLevel: { type: String, default: 'Keep going!' },
// });

// const Student = mongoose.model('Student', StudentSchema);

// export default Student;

// export default mongoose.model('Student', StudentSchema);

import mongoose from "mongoose";
import Booking from "../models/booking.model.js";

const StudentSchema = new mongoose.Schema({
  classes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Class" }],

  attendance: [
    {
      classId: { type: String, required: true },
      className: { type: String, required: true },
      present: { type: Boolean, required: true },
      date: {
        type: Date,
        default: Date.now,
      },
    },
  ],

  planStatus: { type: String },
  level: { type: String, default: "Beginner" },
  streak: { type: Number, default: 0 },
  nextLevel: { type: String, default: "Keep going!" },
});

const Student = mongoose.model("Student", StudentSchema);

export default Student;
