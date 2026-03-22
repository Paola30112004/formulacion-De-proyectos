// Este es el "cerebro" manual de tu app
export interface Exercise {
  id: string;
  name: string;
  muscleGroup: 'biceps' | 'quads' | 'chest' | 'back';
  difficulty: 'beginner' | 'advanced';
  equipment: boolean; // true si requiere pesas
}

export const db_ejercicios: Exercise[] = [
  { id: '1', name: 'Curl de Bíceps', muscleGroup: 'biceps', difficulty: 'beginner', equipment: true },
  { id: '2', name: 'Sentadillas', muscleGroup: 'quads', difficulty: 'beginner', equipment: false },
  // Aquí es donde tú llenarás la base de datos a mano
];