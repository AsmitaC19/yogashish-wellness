import mongoose from "mongoose";

const admin1Schema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: String,
});

const Admin1 = mongoose.model("Admin1", admin1Schema);

export default Admin1;
