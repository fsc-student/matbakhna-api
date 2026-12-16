import { prisma } from "../db.js";
import type { ReviewInput } from "../schemas/review.schema.js";

export const reviewsRepository = {
  listForRecipe: (recipeId: number) =>
    prisma.review.findMany({ where: { recipeId }, orderBy: { createdAt: "desc" } }),
  create: (recipeId: number, data: ReviewInput) => prisma.review.create({ data: { recipeId, ...data } }),
};
