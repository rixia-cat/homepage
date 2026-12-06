import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("主要なページを表示し、横スクロールしない", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "I'm rixia." })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.goto("/blog");
  await expect(page.getByRole("heading", { name: "記事一覧" })).toBeVisible();

  const rss = await (await request.get("/blog/feed.xml")).text();
  const firstItem = /<item>([\s\S]*?)<\/item>/.exec(rss)?.[1] ?? "";
  expect(firstItem, "記事がありません。先に npm run migrate:contentful を実行してください。").not.toBe("");
  const articlePath = new URL(/<link>([^<]+)<\/link>/.exec(firstItem)?.[1] ?? "/blog", "https://rixia.dev").pathname;
  const articleTitle = /<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/.exec(firstItem)?.[1] ?? "";

  await page.goto(articlePath);
  await expect(page.getByRole("heading", { name: articleTitle, level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "記事一覧へ" })).toBeVisible();

  await page.goto("/tags");
  await expect(page.getByRole("heading", { name: "タグ一覧" })).toBeVisible();

  await page.goto("/tags/does-not-exist");
  await expect(page.getByRole("heading", { name: "探しているページは見つかりませんでした" })).toBeVisible();
});

test("ホームは基本的なアクセシビリティ違反を含まない", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
