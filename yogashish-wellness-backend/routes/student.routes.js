import express from 'express';
import { getUpcomingClasses, getActiveBookings, getCompletedClasses, getYogaPlan, getNextClass, getProgress } from '../controllers/student.controller.js';
import { getYogaPlan1 } from '../controllers/yogaPlan.controller.js';

const router = express.Router();

router.get('/:id/upcoming-classes', getUpcomingClasses);
router.get('/:id/active-bookings', getActiveBookings);
router.get('/:id/completed-classes', getCompletedClasses);
router.get('/:id/yoga-plan', getYogaPlan);
router.get('/:id/next-class', getNextClass);
router.get('/:id/progress', getProgress);
router.get('/:studentId/yoga-plan1', getYogaPlan1);

export default router;
