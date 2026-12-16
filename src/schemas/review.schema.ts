import { z } from "zod";

export const ReviewInputSchema = z.object({
  author: z.string().trim().min(2, "الاسم قصير"),
  rating: z.number().int().min(1).max(5, "التقييم لازم يكون من 1 لـ 5"),
  comment: z.string().trim().max(300).optional(),
});

export type ReviewInput = z.infer<typeof ReviewInputSchema>;
