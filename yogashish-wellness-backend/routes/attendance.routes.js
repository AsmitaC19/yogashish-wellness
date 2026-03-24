import express from "express";

import {
  getAllClasses,
  getStudentsByClass,
  saveAttendance
} from "../controllers/attendance.controller.js";

const router = express.Router();

router.get("/classes", getAllClasses);
router.get("/:classId", getStudentsByClass);
router.post("/:classId", saveAttendance);

export default router;