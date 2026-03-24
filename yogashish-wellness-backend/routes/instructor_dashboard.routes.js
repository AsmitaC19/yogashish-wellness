import express from 'express';
import { getDashboardData } from '../controllers/instructor_dashboard.controller.js';

const router = express.Router();

router.get("/:instructorId", getDashboardData);

export default router;
