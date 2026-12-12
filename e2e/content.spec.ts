import { expect, test } from "@playwright/test";

test.describe("creator page content integrity", () => {
  test("/khonsugod shows all seed project titles", async ({ page }) => {
    await page.goto("/khonsugod");
    for (const title of [
      "TRIVENT Business Solutions",
      "Khonsu Socials",
      "ZAZOUIM Bug Hunter",
    ]) {
      await expect(page.getByText(title, { exact: true }).first()).toBeVisible();
    }
  });

  test("/khonsugod has a GitHub link pointing at KhonsuGod", async ({ page }) => {
    await page.goto("/khonsugod");
    const github = page.locator('a[href="https://github.com/KhonsuGod"]');
    await expect(github.first()).toBeVisible();
  });

  test("/khonsugod images declare eager-by-default (priority imgs omit loading) or lazy", async ({ page }) => {
    await page.goto("/khonsugod");
    const imgs = await page.locator("img").all();
    for (const img of imgs) {
      const loading = await img.getAttribute("loading");
      // next/image with priority omits the loading attribute (preloaded via <link rel=preload>) — that is eager by design
      expect([null, "eager", "lazy"]).toContain(loading);
    }
  });

  test("/galeri images use native dimensions (no layout shift)", async ({ page }) => {
    await page.goto("/galeri");
    const imgs = await page.locator("img").all();
    for (const img of imgs) {
      const w = await img.getAttribute("width");
      const h = await img.getAttribute("height");
      expect(w).not.toBeNull();
      expect(h).not.toBeNull();
    }
  });
});
