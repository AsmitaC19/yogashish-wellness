import mongoose from "mongoose";

const userMembershipSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    membershipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Membership",
      required: true,
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
      type: Date,
      required: true,
    },
    remainingClasses: {
      type: mongoose.Schema.Types.Mixed,
    },
    planName: { type: String },
    status: {
      type: String,
      enum: ["active", "expired"],
      default: "active",
    },
    amountPaid: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("UserMembership", userMembershipSchema);
