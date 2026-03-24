import express from 'express';
import { getMyFeedback, getFeedbackByInstructor,submitFeedback} from '../controllers/feedback.controller.js';

const router = express.Router();

router.get('/my/:instructorId', getMyFeedback);
router.get('/instructor/:studentName', getFeedbackByInstructor);
router.post('/instructor/:instructorId', submitFeedback);

export default router;
