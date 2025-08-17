import { z } from 'zod';
import { Status } from '@prisma/client';

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export const statusUpdateSchema = z.object({
  status: z.enum(['Working', 'WorkingRemotely', 'OnVacation', 'BusinessTrip'] as const),
});

export const statusesQuerySchema = z.object({
  status: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type StatusUpdateInput = z.infer<typeof statusUpdateSchema>;
export type StatusesQueryInput = z.infer<typeof statusesQuerySchema>;

export function badRequest(message: string) {
  return {
    error: {
      code: 'BAD_REQUEST',
      message,
    },
  };
} 