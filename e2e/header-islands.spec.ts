import { expect, test } from "@playwright/test";
import { waitForIsland } from "./helpers";

test("ヘッダーのアイランドが動作し、コンソールエラーを出さない", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(String(error)));

  await page.goto("/");
  await expect(page.getByRole("heading", { name: /I'm rixia/ })).toBeVisible();
  await waitForIsland(page, "ThemeMenu");

  await page.getByRole("button", { name: "画面テーマを変更" }).click();
  await page.getByRole("menuitemradio", { name: "ダーク" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);

  await page.getByRole("button", { name: "画面テーマを変更" }).click();
  await page.getByRole("menuitemradio", { name: "ライト" }).click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);

  await page.getByRole("button", { name: "RSSフィードを購読" }).click();
  await expect(page.getByRole("menuitem", { name: /Blogを購読/ })).toBeVisible();
  await page.keyboard.press("Escape");

  expect(errors).toEqual([]);
});

test("クライアント遷移後も現在地表示とテーマが維持される", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/about");
  await waitForIsland(page, "ThemeMenu");

  await page.evaluate(() => {
    localStorage.setItem("theme", "dark");
    document.documentElement.classList.add("dark");
  });

  await page.getByRole("link", { name: "blog", exact: true }).click();

  await expect(page).toHaveURL(/\/blog\/?$/);
  await expect(page.getByRole("link", { name: "blog", exact: true })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("link", { name: "about", exact: true })).not.toHaveAttribute("aria-current", "page");
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("モバイルのサイドドロワーが開閉できる", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await waitForIsland(page, "SiteDrawer");

  await page.getByRole("button", { name: "サイドドロワーを表示" }).click();
  const drawer = page.getByRole("navigation", { name: "モバイルナビゲーション" });
  await expect(drawer).toBeVisible();

  await page.getByRole("button", { name: "サイドドロワーを閉じる" }).click();
  await expect(drawer).toBeHidden();
});
