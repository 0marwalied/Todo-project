import { z } from "zod";

export const TITLE_MAX = 100;
export const BODY_MAX = 300;

export const todoFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required.")
    .max(TITLE_MAX, `Title must be at most ${TITLE_MAX} characters.`),
  body: z
    .string()
    .max(BODY_MAX, `Body must be at most ${BODY_MAX} characters.`)
    .optional(),
  // "YYYY-MM-DD" from <input type="date">; "" means no due date.
  dueDate: z.union([z.iso.date(), z.literal("")]).optional(),
  completed: z.boolean().optional(),
});

export type TodoFormValues = z.infer<typeof todoFormSchema>;
