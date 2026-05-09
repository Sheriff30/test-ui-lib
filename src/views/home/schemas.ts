import { z } from 'zod';

export const showcaseSchema = z.object({
  fullName: z.string().min(2, 'At least 2 characters'),
  email: z.string().email('Invalid email'),
  role: z.string().min(1, 'Required'),
  interests: z.array(z.string()).min(1, 'Pick at least one'),
  experience: z.number().min(0).max(40),
  joinDate: z.date().nullable(),
  newsletter: z.boolean(),
  notifyMe: z.boolean(),
  notes: z.string().optional(),
});

export type ShowcaseFormValues = z.infer<typeof showcaseSchema>;
