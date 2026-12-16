import { Router } from "express";
import { recipesController as c } from "../controllers/recipes.controller.js";
import { reviewsController } from "../controllers/reviews.controller.js";
import { validateBody } from "../middleware/validate.js";
import { RecipeInputSchema, RecipePatchSchema } from "../schemas/recipe.schema.js";
import { ReviewInputSchema } from "../schemas/review.schema.js";

export const recipesRouter = Router();

recipesRouter.get("/", c.list);
recipesRouter.get("/:id", c.get);
recipesRouter.post("/", validateBody(RecipeInputSchema), c.create);
recipesRouter.put("/:id", validateBody(RecipeInputSchema), c.update);
recipesRouter.patch("/:id", validateBody(RecipePatchSchema), c.update);
recipesRouter.delete("/:id", c.remove);
recipesRouter.get("/:id/reviews", reviewsController.list);
recipesRouter.post("/:id/reviews", validateBody(ReviewInputSchema), reviewsController.create);
