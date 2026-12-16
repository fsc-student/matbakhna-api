import { describe, expect, it } from "vitest";
import { normalizeArabic } from "./normalizeArabic.js";

describe("normalizeArabic", () => {
  it("unifies alef forms, taa marbuta and alef maqsura", () => {
    expect(normalizeArabic("أكلة إيطالية آخر مستوى")).toBe("اكله ايطاليه اخر مستوي");
  });
  it("removes diacritics and tatweel and collapses spaces", () => {
    expect(normalizeArabic("  حمّــص   بِطحينة ")).toBe("حمص بطحينه");
  });
});
