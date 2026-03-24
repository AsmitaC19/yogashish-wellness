import {
  getInstructorRequests,
  approveInstructorRequest,
  rejectInstructorRequest,
} from '../controllers/admin.controller.js';
import {getAllUsers,createUser,updateUserRole,createMembership,assignMembership,getPayments,generateReport,getDashboardStats,getClassAttendance,deleteUser,createAdmin} from '../controllers/admin.controller.js'
import express from 'express';
const router = express.Router();

router.get('/instructor-requests', getInstructorRequests);
router.post('/instructor-requests/:id/approve', approveInstructorRequest);
router.post('/instructor-requests/:id/reject', rejectInstructorRequest);
router.get('/users', getAllUsers);
router.post('/users', createUser);
router.patch('/users/:id/role', updateUserRole);
router.post('/memberships', createMembership);
router.patch('/users/:userId/membership', assignMembership);
router.get('/payments', getPayments);
router.post('/reports', generateReport);
router.get('/dashboard', getDashboardStats);
router.get('/class-attendance', getClassAttendance);
router.delete('/users/:id', deleteUser);
router.post('/create-admin', createAdmin);

export default router;
