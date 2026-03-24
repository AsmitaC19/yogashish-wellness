import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // _id: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: 'User',
    //   required: true,
    // },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: [
        "student",
        "pending_instructor",
        "instructor",
        "admin",
        "rejected_instructor",
      ],
      default: "student",
    },
    membershipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Membership",
    },
    membershipActive: Boolean,
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
