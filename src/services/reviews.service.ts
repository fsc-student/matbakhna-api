import { reviewsRepository } from "../repositories/reviews.repository.js";
import type { ReviewInput } from "../schemas/review.schema.js";
import { recipesService } from "./recipes.service.js";

export const reviewsService = {
  async list(recipeId: number) {
    await recipesService.get(recipeId);
    return { data: await reviewsRepository.listForRecipe(recipeId) };
  },
  async create(recipeId: number, input: ReviewInput) {
    await recipesService.get(recipeId);
    return reviewsRepository.create(recipeId, input);
  },
};
