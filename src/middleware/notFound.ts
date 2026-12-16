import type { RequestHandler } from "express";
import { AppError } from "../errors/AppError.js";

export const notFound: RequestHandler = (req) => {
  throw new AppError("NOT_FOUND", `المسار ${req.path} مش موجود`);
};
