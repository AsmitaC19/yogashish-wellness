import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
  },
  generatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  generatedAt: {
    type: Date,
    default: Date.now,
  },
  data: [
    {
      userId: {
        name: { type: String, required: true },
        email: { type: String, required: true },
      },
      package: { type: String, required: true },
      amount: { type: Number, required: true },
      status: { type: String, required: true },
      createdAt: { type: Date, required: true },
    },
  ],
});

export const Report = mongoose.model("Report", reportSchema);

export default mongoose.model("Report", reportSchema);
