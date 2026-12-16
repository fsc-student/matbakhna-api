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
  create: (data: NewRecipe) => prisma.recipe.create({ data }),
  update: (id: number, data: RecipePatch) => prisma.recipe.update({ where: { id }, data }),
  remove: (id: number) => prisma.recipe.delete({ where: { id } }),
};
