import YogaPlan from "../models/yogaPlan.model.js";
import Student from "../models/student.model.js";
import Class from "../models/class.model.js";

export const getYogaPlan1 = async (req, res) => {
  try {
    const { studentId } = req.params;

    const plan = await YogaPlan.findOne({ student: studentId });

    if (!plan) {
      return res.status(404).json({ message: "Yoga plan not found" });
    }

    res.json(plan);
  } catch (error) {
    console.error("Error fetching yoga plan:", error);
    res.status(500).json({ message: "Server error" });
  }
};
