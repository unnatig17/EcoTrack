import express from 'express';
import { createReport, getReports, getAdminStats } from '../controllers/reportController.js';
import { authenticateToken, authorizeAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticateToken, createReport);
router.get('/', authenticateToken, authorizeAdmin, getReports);
router.get('/stats', authenticateToken, authorizeAdmin, getAdminStats);

export default router;
