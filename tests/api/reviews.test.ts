// Runs against a real PostgreSQL test database (DATABASE_URL), never the development one.
import request from "supertest";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { app } from "../../src/app.js";
import { prisma } from "../../src/db.js";

let recipeId: number;

beforeEach(async () => {
  await prisma.review.deleteMany();
  await prisma.recipe.deleteMany();
  const hummus = await prisma.recipe.create({
    data: { title: "حمّص", category: "appetizers", minutes: 20, servings: 4, ingredients: ["حمّص حب", "طحينة"] },
  });
  recipeId = hummus.id;
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("reviews API", () => {
  it("POST /api/v1/recipes/:id/reviews saves a review", async () => {
    const res = await request(app)
      .post(`/api/v1/recipes/${recipeId}/reviews`)
      .send({ author: "عمر", rating: 5, comment: "طيب كتير" });

    expect(res.status).toBe(201);
    expect(await prisma.review.count({ where: { recipeId } })).toBe(1);
  });

  it("rejects a rating above 5", async () => {
    const res = await request(app)
      .post(`/api/v1/recipes/${recipeId}/reviews`)
      .send({ author: "ليلى", rating: 6 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("rejects a rating of 0", async () => {
    const res = await request(app)
      .post(`/api/v1/recipes/${recipeId}/reviews`)
      .send({ author: "ليلى", rating: 0 });

    expect(res.status).toBe(400);
  });

  it("returns 404 for a recipe that does not exist", async () => {
    const res = await request(app).post("/api/v1/recipes/999999/reviews").send({ author: "سارة", rating: 4 });

    expect(res.status).toBe(404);
  });

  it("GET /api/v1/recipes/:id/reviews lists the reviews", async () => {
    await request(app).post(`/api/v1/recipes/${recipeId}/reviews`).send({ author: "عمر", rating: 4 });
    const res = await request(app).get(`/api/v1/recipes/${recipeId}/reviews`);

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
  });
});
