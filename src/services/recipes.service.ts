import { AppError } from "../errors/AppError.js";
import { recipesRepository } from "../repositories/recipes.repository.js";
import type { ListQuery, RecipePatch } from "../schemas/recipe.schema.js";
import type { z } from "zod";
import type { RecipeInputSchema } from "../schemas/recipe.schema.js";

const notFound = () => new AppError("NOT_FOUND", "الوصفة مش موجودة");

export const recipesService = {
  async list(query: ListQuery) {
    const { data, total } = await recipesRepository.list(query);
    return {
      data,
      meta: { page: query.page, pageSize: query.pageSize, total, totalPages: Math.ceil(total / query.pageSize) },
    };
  },
  async get(id: number) {
    const recipe = await recipesRepository.findById(id);
    if (!recipe) throw notFound();
    return recipe;
  },
  create: (data: z.infer<typeof RecipeInputSchema>) => recipesRepository.create(data),
  async update(id: number, data: RecipePatch) {
    await this.get(id);
    return recipesRepository.update(id, data);
  },
  async remove(id: number) {
    await this.get(id);
    await recipesRepository.remove(id);
  },
};
