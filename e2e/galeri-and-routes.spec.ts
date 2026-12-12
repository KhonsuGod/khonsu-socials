import { expect, test } from "@playwright/test";

test("/galeri renders 200 with at least one img", async ({ page }) => {
  const res = await page.goto("/galeri");
  expect(res?.status()).toBe(200);
  await expect(page.locator("img").first()).toBeVisible();
});

test("/galeri images all have alt attribute", async ({ page }) => {
  await page.goto("/galeri");
  const imgs = page.locator("img");
  const count = await imgs.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    expect(await imgs.nth(i).getAttribute("alt")).not.toBeNull();
  }
});

test("/ redirects (307)", async ({ request }) => {
  const res = await request.get("/", { maxRedirects: 0 });
  expect(res.status()).toBe(307);
});

test("/admin is 404", async ({ page }) => {
  const res = await page.goto("/admin");
  expect(res?.status()).toBe(404);
});
