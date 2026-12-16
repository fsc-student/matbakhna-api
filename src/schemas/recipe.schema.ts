import { z } from "zod";

export const CategorySchema = z.enum(["appetizers", "mains", "desserts"]);

export const RecipeInputSchema = z.object({
  title: z.string().trim().min(2, "العنوان قصير"),
  category: CategorySchema,
  minutes: z.number().int().positive(),
  servings: z.number().int().positive(),
  ingredients: z.array(z.string().min(1)).min(1),
  steps: z.array(z.string().min(1)).default([]),
});

export const RecipePatchSchema = RecipeInputSchema.partial();

export const ListQuerySchema = z.object({
  q: z.string().trim().optional(),
  category: CategorySchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(6),
});

export const IdParamSchema = z.object({ id: z.coerce.number().int().positive() });

export type RecipeInput = z.input<typeof RecipeInputSchema>;
export type RecipePatch = z.infer<typeof RecipePatchSchema>;
export type ListQuery = z.infer<typeof ListQuerySchema>;
