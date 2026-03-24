import express from 'express';
import { getAllMemberships, createMembership, deleteMembership, updateMembership} from '../controllers/membership.controller.js';
const router = express.Router();

router.get('/', getAllMemberships);
router.post('/', createMembership);
router.put('/:id', updateMembership);
router.delete('/:id', deleteMembership);

export default router;
