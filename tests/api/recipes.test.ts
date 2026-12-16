import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../src/repositories/recipes.repository.js", () => ({
  recipesRepository: {
    list: vi.fn(),
    findById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}));

const { app } = await import("../../src/app.js");
const { recipesRepository } = await import("../../src/repositories/recipes.repository.js");
const repo = vi.mocked(recipesRepository);

const hummus = { id: 1, title: "حمّص", category: "appetizers", minutes: 20, servings: 4, ingredients: ["طحينة"], steps: [] };

describe("recipes API", () => {
  beforeEach(() => {
    repo.list.mockResolvedValue({ data: [hummus] as never, total: 1 });
    repo.findById.mockResolvedValue(null);
  });

  it("GET /api/v1/health answers ok", async () => {
    const res = await request(app).get("/api/v1/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  it("GET /api/v1/recipes returns data and meta", async () => {
    const res = await request(app).get("/api/v1/recipes?pageSize=6");
    expect(res.status).toBe(200);
    expect(res.body.meta).toEqual({ page: 1, pageSize: 6, total: 1, totalPages: 1 });
  });

  it("GET /api/v1/recipes/99 is 404 in the shared error format", async () => {
    const res = await request(app).get("/api/v1/recipes/99");
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe("NOT_FOUND");
  });

  it("POST with a short title is a 400 validation error", async () => {
    const res = await request(app).post("/api/v1/recipes").send({ title: "ح" });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
    expect(repo.create).not.toHaveBeenCalled();
  });
});
