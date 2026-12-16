import { z } from "zod";
export const recipeSchema = z.object({
  title: z.string().trim().min(1, "العنوان مطلوب"),
  categoryId: z.int(),
  minutes: z.int().min(5).max(600),
  servings: z.int().positive().default(4),
});
export const loginSchema = z.object({ email: z.email(), password: z.string().min(1) });
export const registerSchema = z.object({ name: z.string().min(2), email: z.email(), password: z.string().min(10) });
