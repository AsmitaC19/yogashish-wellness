import Feedback from "../models/feedback.model.js";

export const getMyFeedback = async (req, res) => {
  try {
    const { instructorId } = req.params;

    const feedback = await Feedback.find({ instructorId: instructorId }).sort({
      createdAt: -1,
    });

    res.json(feedback);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getFeedbackByInstructor = async (req, res) => {
  try {
    const { studentName } = req.params;

    const feedbacks = await Feedback.find({ studentName }).sort({
      createdAt: -1,
    });

    res.json(feedbacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const submitFeedback = async (req, res) => {
  const { instructorId } = req.params;
  const { studentName, className, rating, comment } = req.body;

  if (!studentName || !className || !rating) {
    return res
      .status(400)
      .json({ message: "Student name, class, and rating are required" });
  }

  try {
    const newFeedback = new Feedback({
      studentName,
      className,
      rating,
      comment,
      instructorId,
    });

    await newFeedback.save();
    res.status(201).json(newFeedback);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
