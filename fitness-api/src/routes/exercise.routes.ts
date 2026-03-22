import { Router } from 'express';
import { getExercisesByMuscleGroup } from '../controllers/exercise.controller.js';

const router = Router();

router.get('/:muscleGroup', getExercisesByMuscleGroup);

export default router;
