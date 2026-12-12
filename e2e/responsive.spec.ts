import { expect, test } from "@playwright/test";

test.describe("responsive layout", () => {
  const widths = [320, 375, 768, 1280, 1920] as const;

  for (const width of widths) {
    test(`no horizontal overflow at ${width}px on /khonsugod`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/khonsugod");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test(`no horizontal overflow at ${width}px on /galeri`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/galeri");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("tap targets on /khonsugod are at least 24px", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/khonsugod");
    const small = await page.evaluate(() => {
      const bad: string[] = [];
      for (const el of document.querySelectorAll('a[href], button')) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue; // hidden
        if (rect.height > 0 && rect.height < 24) {
          bad.push(`${el.tagName}: ${Math.round(rect.height)}px`);
        }
      }
      return bad;
    });
    expect(small).toEqual([]);
  });

  test("html/body has overflow-x clip", async ({ page }) => {
    await page.goto("/khonsugod");
    for (const sel of ["html", "body"]) {
      const val = await page.locator(sel).evaluate(
        (el) => getComputedStyle(el).overflowX,
      );
      expect(["clip", "hidden"]).toContain(val);
    }
  });
});
