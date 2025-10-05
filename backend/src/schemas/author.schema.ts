import { z } from 'zod';

export const createAuthorSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  bio: z.string().optional(),
});

export const updateAuthorSchema = z.object({
  name: z.string().min(1, 'Name is required').optional(),
  bio: z.string().optional(),
});

export const authorIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type CreateAuthorInput = z.infer<typeof createAuthorSchema>;
export type UpdateAuthorInput = z.infer<typeof updateAuthorSchema>;
export type AuthorIdInput = z.infer<typeof authorIdSchema>;
