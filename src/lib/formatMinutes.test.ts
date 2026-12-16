import { describe, expect, it } from "vitest";
import { formatMinutes } from "./formatMinutes.js";

describe("formatMinutes", () => {
  it.each([
    [1, "دقيقة"],
    [2, "دقيقتين"],
    [3, "3 دقايق"],
    [45, "45 دقيقة"],
    [60, "ساعة"],
    [75, "ساعة و15 دقيقة"],
    [120, "ساعتين"],
  ])("%i -> %s", (n, text) => {
    expect(formatMinutes(n)).toBe(text);
  });
});
