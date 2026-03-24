import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    amount: Number,
    currency: String,
    status: {
      type: String,
      enum: ["success", "failed", "pending"],
    },
  },
  { timestamps: true },
);

export default mongoose.model("Payment", paymentSchema);
