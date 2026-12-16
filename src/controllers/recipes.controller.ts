import type { Request, Response } from "express";
import { parse } from "../middleware/validate.js";
import { IdParamSchema, ListQuerySchema } from "../schemas/recipe.schema.js";
import { recipesService } from "../services/recipes.service.js";

const idOf = (req: Request) => parse(IdParamSchema, req.params).id;

export const recipesController = {
  list: async (req: Request, res: Response) => {
    res.json(await recipesService.list(parse(ListQuerySchema, req.query)));
  },
  get: async (req: Request, res: Response) => {
    res.json(await recipesService.get(idOf(req)));
  },
  create: async (req: Request, res: Response) => {
    const recipe = await recipesService.create(req.body);
    res.status(201).location(`/api/v1/recipes/${recipe.id}`).json(recipe);
  },
  update: async (req: Request, res: Response) => {
    res.json(await recipesService.update(idOf(req), req.body));
  },
  remove: async (req: Request, res: Response) => {
    await recipesService.remove(idOf(req));
    res.status(204).end();
  },
};
