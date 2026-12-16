import { describe, expect, it } from "vitest";
import { averageRating } from "./averageRating.js";

describe("averageRating", () => {
  it("rounds to one decimal", () => {
    expect(averageRating([5, 4, 4])).toBe(4.3);
  });
  it("returns null for no ratings", () => {
    expect(averageRating([])).toBeNull();
  });
});
