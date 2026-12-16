import type { ErrorRequestHandler } from "express";
import { AppError } from "../errors/AppError.ts";
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    return res.status(err.status).json({ error: { code: err.code, message: err.message, details: err.details } });
  }
  console.error(err);
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "صار خطأ بالسيرفر", details: [] } });
};
