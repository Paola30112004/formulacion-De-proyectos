import { Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma.js';

export const getExercisesByMuscleGroup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { muscleGroup } = req.params;

    const exercises = await prisma.exercise.findMany({
      where: {
        muscleGroup: {
          contains: muscleGroup,
          mode: 'insensitive',
        },
      },
    });

    res.json(exercises);
  } catch (error) {
    next(error);
  }
};
