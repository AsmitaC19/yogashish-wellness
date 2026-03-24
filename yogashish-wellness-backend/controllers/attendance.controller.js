import Booking from "../models/booking.model.js";
import Student from "../models/student.model.js";
import ClassModel from "../models/class.model.js";

export const getAllClasses = async (req, res) => {
  try {
    const classes = await ClassModel.find();
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const getStudentsByClass = async (req, res) => {
  try {
    const { classId } = req.params;

    const classData = await ClassModel.findById(classId);
    if (!classData) return res.status(404).json({ error: "Class not found" });

    const bookings = await Booking.find({
      classes: classId,
      status: "upcoming",
    });

    const students = await Promise.all(
      bookings.map(async (b) => {
        const studentDoc = b.studentId;
        if (!studentDoc) return null;

        let student = await Student.findById(studentDoc._id);
        if (!student) {
          student = new Student({
            _id: studentDoc._id,
            classes: [classId],
            attendance: [],
          });
          await student.save();
        } else {
          if (!student.classes.includes(classId)) {
            student.classes.push(classId);
            await student.save();
          }
        }

        const attendanceRecord = student.attendance?.find(
          (a) => a?.classId && a.classId.toString() === classId,
        );

        return {
          _id: student._id,
          name: b.studentName,
          present: attendanceRecord ? attendanceRecord.present : false,
        };
      }),
    );

    res.json({
      class: classData,
      students: students.filter(Boolean),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const saveAttendance = async (req, res) => {
  try {
    const { classId } = req.params;
    const { attendance, className } = req.body;

    if (!classId || !attendance || !className) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const today = new Date();

    const oneMonthAgo = new Date();
    oneMonthAgo.setDate(today.getDate() - 30);

    const updatePromises = attendance.map(async ({ studentId, present }) => {
      await Student.updateOne(
        { _id: studentId },
        {
          $pull: {
            attendance: {
              date: { $lt: oneMonthAgo },
            },
          },
        },
      );

      await Student.updateOne(
        { _id: studentId },
        {
          $pull: {
            attendance: {
              classId: classId,
              date: {
                $gte: new Date(today.setHours(0, 0, 0, 0)),
                $lte: new Date(today.setHours(23, 59, 59, 999)),
              },
            },
          },
        },
      );

      return Student.findByIdAndUpdate(
        studentId,
        {
          $push: {
            attendance: {
              classId,
              className,
              present,
              date: new Date(),
            },
          },
        },
        { new: true },
      );
    });

    const updatedStudents = await Promise.all(updatePromises);

    res.status(200).json({
      message: "Attendance saved successfully",
      students: updatedStudents,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while saving attendance" });
  }
};
