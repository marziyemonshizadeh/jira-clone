import { z } from "zod";

const fields = {
  company: z.string().trim().min(1).max(200),
  position: z.string().trim().min(1).max(200),
  location: z.string().max(300).optional(),
  notes: z.string().max(10000).optional(),
  salary: z.string().max(100).optional(),
  jobUrl: z
    .union([z.url().refine((value) => /^https?:/.test(value)), z.literal("")])
    .optional(),
  tags: z.array(z.string().trim().min(1).max(50)).max(20).optional(),
  description: z.string().max(20000).optional(),
};

export const createJobSchema = z.object({
  ...fields,
  boardId: z.string().min(1),
  columnId: z.string().min(1),
});

export const updateJobSchema = z
  .object(fields)
  .partial()
  .extend({
    columnId: z.string().min(1).optional(),
    order: z.number().int().min(0).max(100000).optional(),
  });

export type JobApplicationData = z.infer<typeof createJobSchema>;
export type JobApplicationUpdates = z.infer<typeof updateJobSchema>;
