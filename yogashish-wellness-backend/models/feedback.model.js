import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    instructorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    studentName: { type: String, required: true },
    className: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: String,
  },
  { timestamps: true },
);

export default mongoose.model("Feedback", feedbackSchema);
