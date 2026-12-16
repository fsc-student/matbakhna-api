import { prisma } from "../db.js";
import type { ListQuery, RecipePatch } from "../schemas/recipe.schema.js";
import type { z } from "zod";
import type { RecipeInputSchema } from "../schemas/recipe.schema.js";

type NewRecipe = z.infer<typeof RecipeInputSchema>;

export const recipesRepository = {
  async list({ q, category, page, pageSize }: ListQuery) {
    const where = {
      ...(q ? { title: { contains: q } } : {}),
      ...(category ? { category } : {}),
    };
    const [data, total] = await Promise.all([
      prisma.recipe.findMany({ where, orderBy: { id: "asc" }, skip: (page - 1) * pageSize, take: pageSize }),
      prisma.recipe.count({ where }),
    ]);
    return { data, total };
  },
  findById: (id: number) => prisma.recipe.findUnique({ where: { id } }),
  // expand: write the old column (minutes) and the new one (prepTime)
  create: (data: NewRecipe) =>
    prisma.recipe.create({ data: { ...data, prepTime: data.minutes } }),
  update: (id: number, data: RecipePatch) =>
    prisma.recipe.update({
      where: { id },
      data: { ...data, ...(data.minutes !== undefined && { prepTime: data.minutes }) },
    }),
  remove: (id: number) => prisma.recipe.delete({ where: { id } }),
};
