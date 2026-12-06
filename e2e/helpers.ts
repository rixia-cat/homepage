import { expect, type Page } from "@playwright/test";

export async function waitForIsland(page: Page, componentName: string) {
  await expect
    .poll(async () => {
      try {
        return await page.evaluate((name) => {
          const islands = [...document.querySelectorAll("astro-island")].filter((island) =>
            island.getAttribute("component-url")?.includes(name)
          );
          return islands.length > 0 && islands.every((island) => !island.hasAttribute("ssr"));
        }, componentName);
      } catch {
        // クライアントルーターの初期化中は execution context が作り直されることがある
        return false;
      }
    })
    .toBe(true);
}
