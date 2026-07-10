import { describe, expect, it } from "vitest";
import { progressFor } from "./FloatingBottomActionBar";

describe("progressFor", () => {
  it("returns zero when the document has no scroll range", () => {
    expect(progressFor(0, 800, 800)).toBe(0);
  });

  it("clamps progress to the readable range", () => {
    expect(progressFor(250, 1_000, 500)).toBe(50);
    expect(progressFor(900, 1_000, 500)).toBe(100);
  });
});
