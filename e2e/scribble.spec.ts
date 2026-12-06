import { expect, test } from "@playwright/test";
import { waitForIsland } from "./helpers";

test("Scribbleは広い画面で2列、モバイルで1列に並ぶ", async ({ page }) => {
  await page.goto("/scribble");
  await waitForIsland(page, "ScribbleCardGrid");
  const cards = page.locator("main button[aria-haspopup='dialog']");
  await expect(cards).toHaveCount(2);
  const first = await cards.nth(0).boundingBox();
  const second = await cards.nth(1).boundingBox();
  if (!first || !second) throw new Error("Scribble cards are not visible");
  if ((await page.evaluate(() => window.innerWidth)) >= 640) {
    expect(second.x).toBeGreaterThan(first.x + first.width);
  } else {
    expect(second.x).toBeCloseTo(first.x, 0);
    expect(second.y).toBeGreaterThan(first.y + first.height);
  }
});
