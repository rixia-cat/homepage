/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

export default getViteConfig({
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },
  test: {
    css: true,
    exclude: ["e2e/**", "node_modules/**"],
  },
});
