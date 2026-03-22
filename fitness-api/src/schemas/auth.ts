import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  name: z.string().min(2, 'Nombre demasiado corto'),
  phone: z.string().optional(),
  age: z.number().min(13),
  weight: z.number().min(30),
  height: z.number().min(100),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  goals: z.array(z.string()).min(1),
});

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string(),
});
