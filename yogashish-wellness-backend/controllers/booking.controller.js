import Booking from "../models/booking.model.js";
import Class from "../models/class.model.js";

export const getBookings = async (req, res) => {
  try {
    const { studentId } = req.params;
    const bookings = await Booking.find({ studentId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getClassesWithBookings = async (req, res) => {
  const { instructorId } = req.params;

  try {
    const classes = await Class.find({ instructorId });

    const bookings = await Booking.find({
      classes: { $in: classes.map((c) => c._id) },
      status: "upcoming",
    });

    const classesWithBooked = classes.map((cls) => {
      const bookedCount = bookings
        .filter((b) =>
          b.classes.some((id) => id.toString() === cls._id.toString()),
        )
        .reduce((acc, b) => acc + (b.bookedSeats || 1), 0);

      return {
        ...cls.toObject(),
        booked: bookedCount,
      };
    });

    res.json(classesWithBooked);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (booking.status === "cancelled")
      return res.status(400).json({ message: "Booking already cancelled" });

    booking.status = "cancelled";
    await booking.save();

    const classData = await Class.findById(booking.classes[0]);
    if (classData && classData.registeredStudents > 0) {
      classData.registeredStudents -= 1;
      await classData.save();
    }

    res.json({ message: "Booking cancelled" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
