import type { Request, Response } from "express";
import { parse } from "../middleware/validate.js";
import { IdParamSchema } from "../schemas/recipe.schema.js";
import { reviewsService } from "../services/reviews.service.js";

const idOf = (req: Request) => parse(IdParamSchema, req.params).id;

export const reviewsController = {
  list: async (req: Request, res: Response) => {
    res.json(await reviewsService.list(idOf(req)));
  },
  create: async (req: Request, res: Response) => {
    res.status(201).json(await reviewsService.create(idOf(req), req.body));
  },
};
