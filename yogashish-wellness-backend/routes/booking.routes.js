import express from 'express';
import { getBookings, cancelBooking, getClassesWithBookings } from '../controllers/booking.controller.js';

const router = express.Router();

router.get('/:studentId', getBookings);
router.put('/:id/cancel', cancelBooking);
router.get("/:instructorId/bookings", getClassesWithBookings);

export default router;
