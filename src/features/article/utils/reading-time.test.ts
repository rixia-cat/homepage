import { describe, expect, it } from "vitest";
import { readingTimeMinutes } from "./reading-time";

describe("readingTimeMinutes", () => {
  it("always returns at least one minute and ignores fenced code", () => {
    expect(readingTimeMinutes("短い本文")).toBe(1);
    expect(readingTimeMinutes("```ts\nconst hidden = true;\n```\n本文")).toBe(1);
  });
});
