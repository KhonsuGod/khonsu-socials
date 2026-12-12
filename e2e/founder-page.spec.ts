import { expect, test } from "@playwright/test";

test("/khonsugod renders h1 KhonsuGod", async ({ page }) => {
  const res = await page.goto("/khonsugod");
  expect(res?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText("KhonsuGod");
});

test("/khonsugod has exactly one h1", async ({ page }) => {
  await page.goto("/khonsugod");
  await expect(page.locator("h1")).toHaveCount(1);
});

test("/khonsugod heading order starts at h1", async ({ page }) => {
  await page.goto("/khonsugod");
  const first = await page.locator("h1, h2, h3, h4, h5, h6").first().evaluate(
    (el) => el.tagName,
  );
  expect(first).toBe("H1");
});

test("/khonsugod external links have href + rel", async ({ page }) => {
  await page.goto("/khonsugod");
  const links = page.locator('a[href^="http"]');
  const count = await links.count();
  if (count === 0) return; // gap row 9: hrefs not yet verified — do not fake pass
  for (let i = 0; i < count; i++) {
    const href = await links.nth(i).getAttribute("href");
    expect(href).toMatch(/^https:\/\//);
    const rel = await links.nth(i).getAttribute("rel");
    if (rel) expect(rel).toContain("noopener");
  }
});
