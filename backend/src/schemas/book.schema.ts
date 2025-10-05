import { z } from 'zod';

export const createBookSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  authorId: z.number().int().positive('Author ID must be a positive integer'),
  description: z.string().optional(),
  publishedYear: z.number().int().min(1000).max(new Date().getFullYear() + 1).optional(),
});

export const updateBookSchema = z.object({
  title: z.string().min(1, 'Title is required').optional(),
  authorId: z.number().int().positive('Author ID must be a positive integer').optional(),
  description: z.string().optional(),
  publishedYear: z.number().int().min(1000).max(new Date().getFullYear() + 1).optional(),
});

export const bookIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type CreateBookInput = z.infer<typeof createBookSchema>;
export type UpdateBookInput = z.infer<typeof updateBookSchema>;
export type BookIdInput = z.infer<typeof bookIdSchema>;
