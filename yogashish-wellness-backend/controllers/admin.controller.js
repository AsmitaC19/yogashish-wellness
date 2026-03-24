import User from "../models/user.model.js";
import Membership from "../models/membership.model.js";
import Payment from "../models/payment.model.js";
import Report from "../models/report.model.js";
import Booking from "../models/booking.model.js";
import bcrypt from "bcryptjs";
import UserMembership from "../models/userMembership.model.js";

export const getInstructorRequests = async (req, res) => {
  try {
    const requests = await User.find({ role: "pending_instructor" }).populate(
      "_id",
      "fullName email",
    );

    res.status(200).json(requests);
  } catch (error) {
    console.error("Get instructor requests error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const approveInstructorRequest = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "pending_instructor") {
      return res.status(400).json({ message: "Request already processed" });
    }

    user.role = "instructor";
    await user.save();

    res.status(200).json({ message: "Instructor approved successfully" });
  } catch (error) {
    console.error("Approve instructor error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const rejectInstructorRequest = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "pending_instructor") {
      return res.status(400).json({ message: "Request already processed" });
    }

    user.role = "rejected_instructor";
    await user.save();

    res.status(200).json({ message: "Instructor approved successfully" });
  } catch (error) {
    console.error("Approve instructor error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* USERS */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.log("error", error);
  }
};

export const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (error) {
    console.log("error", error);
  }
};

export const updateUserRole = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, {
      role: req.body.role,
    });
    res.json({ message: "Role updated" });
  } catch (error) {
    console.log("error", error);
  }
};

export const createMembership = async (req, res) => {
  try {
    const membership = await Membership.create(req.body);
    res.json(membership);
  } catch (error) {
    console.log("error", error);
  }
};

export const assignMembership = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.userId, {
      membershipId: req.body.membershipId,
    });
    res.json({ message: "Membership assigned" });
  } catch (error) {
    console.log("error", error);
  }
};

export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate("userId");
    res.json(payments);
  } catch (error) {
    console.log("error", error);
  }
};

export const generateReport = async (req, res) => {
  try {
    let data;

    if (req.body.type === "revenue") {
      data = await Payment.aggregate([
        { $match: { status: "success" } },
        { $group: { _id: null, total: { $sum: "$amount" } } },
      ]);
    }
  } catch (error) {
    console.log("error", error);
  }

  const report = await Report.create({
    reportId: uuid(),
    type: req.body.type,
    generatedBy: req.admin._id,
    attribute1: data,
  });

  res.json(report);
};

export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const activeMemberships = await UserMembership.countDocuments({
      endDate: { $gt: new Date() },
      status: "active",
    });

    const monthlyRevenue = await UserMembership.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amountPaid" },
        },
      },
    ]);

    const roleDistribution = await User.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } },
    ]);

    const popularClasses = await Booking.aggregate([
      { $unwind: "$className" },
      { $group: { _id: "$className", bookings: { $sum: 1 } } },
      { $sort: { bookings: -1 } },
      { $limit: 3 },
    ]);

    res.json({
      totalUsers,
      activeMemberships,
      monthlyRevenue: monthlyRevenue[0]?.total || 0,
      roleDistribution,
      popularClasses,
    });
  } catch (error) {
    res.status(500).json({ message: "Dashboard error", error });
  }
};

export const getClassAttendance = async (req, res) => {
  try {
    const bookings = await Booking.find();

    if (!bookings.length) {
      return res.json({ attendance: 0 });
    }

    let totalSeats = 0;
    let bookedSeats = 0;

    bookings.forEach((b) => {
      totalSeats += b.totalSeats || 0;
      bookedSeats += b.classes?.length || 0;
    });

    const attendance =
      totalSeats === 0 ? 0 : Math.round((bookedSeats / totalSeats) * 100);

    res.json({ attendance });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error calculating attendance" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error("Delete user error:", error);
    res.status(500).json({
      message: "Failed to delete user",
    });
  }
};

export const createAdmin = async (req, res) => {
  try {
    console.log("Req body:", req.body);

    const { name, email, password } = req.body;
    console.log({ name, email, password });

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const exists = await User.findOne({ email });
    console.log("User exists?", exists);

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed password:", hashedPassword);

    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });
    console.log("Admin created:", admin);

    res.status(201).json({
      message: "Admin created successfully",
      admin: {
        id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
