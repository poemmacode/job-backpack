import { z } from 'zod';

export const createResumeVersionSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  tags: z.array(z.string()).optional(),
  isDefault: z.boolean().optional(),
});

export const updateResumeVersionSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters').optional(),
  tags: z.array(z.string()).optional(),
  isDefault: z.boolean().optional(),
});

export const resumeVersionFiltersSchema = z.object({
  search: z.string().optional(),
  tags: z.array(z.string()).optional(),
  isDefault: z.boolean().optional(),
});

export type CreateResumeVersionFormData = z.infer<typeof createResumeVersionSchema>;
export type UpdateResumeVersionFormData = z.infer<typeof updateResumeVersionSchema>;
export type ResumeVersionFiltersFormData = z.infer<typeof resumeVersionFiltersSchema>;
