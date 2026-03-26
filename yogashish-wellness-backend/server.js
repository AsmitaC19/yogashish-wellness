import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import authRoutes from "./routes/auth.route.js";
import adminRoutes from "./routes/admin.routes.js";
import membershipRoutes from "./routes/membership.routes.js";
import reportRoutes from "./routes/report.routes.js";
import instructorDashboardRoutes from "./routes/instructor_dashboard.routes.js";
import classRoutes from "./routes/class.routes.js";
import attendanceRoutes from "./routes/attendance.routes.js";
import feedbackRoutes from "./routes/feedback.routes.js";
import studentRoutes from "./routes/student.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import userMembershipRoutes from "./routes/userMemberships.route.js";
import paymentRoutes from "./routes/payment.routes.js";
import generateMonthlyPaymentsReport from "./controllers/report.controller.js";
import cron from "node-cron";


const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: ["http://localhost:8081", "http://localhost:5173"] }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/memberships", membershipRoutes);
app.use("/api/instructor-dashboard", instructorDashboardRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/user-memberships", userMembershipRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/reports", reportRoutes);

const mongoURI = process.env.MONGO_URI;

mongoose
  .connect(mongoURI, {})
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Mongo error:", err.message);
  });

// Scheduler: generate report every 1st day of month
cron.schedule("0 0 1 * *", async () => {
  try {
    await generateMonthlyPaymentsReport("69771e1f5095d195447328f0"); 
    console.log("Monthly payments report generated!");
  } catch (err) {
    console.error("Error generating monthly report:", err);
  }
});
