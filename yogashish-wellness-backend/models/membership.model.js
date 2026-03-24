import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: String, enum: ["monthly", "yearly"], required: true },
    classes: { type: mongoose.Schema.Types.Mixed, default: "unlimited" },
    description: String,
    subscribers: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("Membership", membershipSchema);
