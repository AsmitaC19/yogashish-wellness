import express from 'express';
import { getClasses, addClass, deleteClass, updateClass, getClassesByInstructor, bookClass} from '../controllers/class.controller.js';

const router = express.Router();

router.get('/', getClasses);
router.get("/instructor/:instructorId", getClassesByInstructor);
router.post('/', addClass);
router.put('/:id', updateClass);
router.delete('/:id', deleteClass);
router.post('/book/:id', bookClass);

export default router;
