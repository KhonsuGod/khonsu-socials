import { expect, test } from "@playwright/test";

test("/khonsugod renders 200", async ({ page }) => {
  const res = await page.goto("/khonsugod");
  expect(res?.status()).toBe(200);
  await expect(page.locator("img").first()).toBeVisible();
});

test("/ redirects (307)", async ({ request }) => {
  const res = await request.get("/", { maxRedirects: 0 });
  expect(res.status()).toBe(307);
});

test("/admin is 404", async ({ page }) => {
  const res = await page.goto("/admin");
  expect(res?.status()).toBe(404);
});
