import express from 'express';
import { getReports, getStats, downloadReport  } from '../controllers/report.controller.js';

const router = express.Router();

router.get('/reports', getReports);
router.get('/stats', getStats);
router.get('/download/:id', downloadReport);

export default router;
