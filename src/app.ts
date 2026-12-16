import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { recipesRouter } from "./routes/recipes.routes.js";

export const app = express();

app.set("trust proxy", 1);
app.use(cors({ origin: config.CORS_ORIGIN }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/v1/health", (_req, res) => {
  res.json({ status: "ok" });
});
app.use("/api/v1/recipes", recipesRouter);

app.use(notFound);
app.use(errorHandler);
