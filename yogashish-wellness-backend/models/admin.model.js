import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  adminId: String,
  permissions: [String],
});

export default mongoose.model("Admin", adminSchema);
