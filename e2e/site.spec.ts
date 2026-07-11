import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("主要なローカルFixtureを表示し、横スクロールしない", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "I'm rixia." })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.goto("/blog/welcome-to-rixia-dev");
  await expect(page.getByRole("heading", { name: "rixia.devへようこそ" })).toBeVisible();
  await expect(page.getByRole("button", { name: "コードをコピー" })).toBeVisible();

  await page.goto("/tags/local-preview");
  await expect(page.getByRole("heading", { name: "Local preview の記事" })).toBeVisible();
  await page.goto("/tags/does-not-exist");
  await expect(page.getByRole("heading", { name: "探しているページは見つかりませんでした" })).toBeVisible();
});

test("ホームは基本的なアクセシビリティ違反を含まない", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
