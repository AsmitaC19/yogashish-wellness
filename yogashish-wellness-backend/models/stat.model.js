import mongoose from "mongoose";

const statSchema = new mongoose.Schema({
  key: String,
  current: Number,
  previous: Number,
  change: Number,
});

export default mongoose.model("Stat", statSchema);
