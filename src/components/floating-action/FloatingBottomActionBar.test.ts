import { describe, expect, it } from "vitest";
import { progressFor, shouldShowBackToTop } from "./FloatingBottomActionBar";

describe("progressFor", () => {
  it("returns zero when the document has no scroll range", () => {
    expect(progressFor(0, 800, 800)).toBe(0);
  });

  it("clamps progress to the readable range", () => {
    expect(progressFor(250, 1_000, 500)).toBe(50);
    expect(progressFor(900, 1_000, 500)).toBe(100);
  });
});

describe("shouldShowBackToTop", () => {
  it("keeps the control hidden at the top", () => {
    expect(shouldShowBackToTop(0)).toBe(false);
  });

  it("shows the control after any scroll", () => {
    expect(shouldShowBackToTop(1)).toBe(true);
  });
});
