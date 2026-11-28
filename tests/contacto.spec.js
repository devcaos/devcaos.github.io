import { test, expect } from "@playwright/test";
import { pages } from "./pages.js";

for (const p of pages) {
  test(`E3 [${p.lang}] technologies: at most 12, plain text, no percentages`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const section = page.locator("#tecnologias");
    await expect(
      section.getByRole("heading", { level: 2, name: p.t.skills }),
    ).toBeVisible();

    const items = section.locator(".tags li");
    const count = await items.count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThanOrEqual(12);
    for (const text of await items.allInnerTexts()) {
      expect(text).not.toMatch(/\d+\s*%/);
    }
    await expect(section.locator(".tags li > *")).toHaveCount(0);
  });

  test(`E4 [${p.lang}] contact links are exact`, async ({ page }) => {
    await page.goto(p.path);
    const contact = page.locator("#contacto");
    await expect(contact.locator('a[href^="mailto:"]')).toHaveAttribute(
      "href",
      "mailto:lmcastel.devcaos@gmail.com",
    );
    await expect(contact.locator('a[href*="github.com"]')).toHaveAttribute(
      "href",
      "https://github.com/devcaos",
    );
    await expect(contact.locator('a[href*="linkedin.com"]')).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/luis-miguel-castel-osuna-259518452/",
    );
    await expect(
      contact.locator(".contact__list").getByRole("link"),
    ).toHaveCount(3);
  });

  for (const size of [
    { width: 390, height: 844 },
    { width: 1366, height: 768 },
  ]) {
    test(`E4 [${p.lang}] contact is one click away from the first screen at ${size.width}x${size.height}`, async ({
      page,
    }) => {
      await page.setViewportSize(size);
      await page.goto(p.path);

      const navLink = page
        .getByRole("navigation", { name: p.t.nav })
        .getByRole("link", { name: p.t.contact });
      await expect(navLink).toBeInViewport({ ratio: 1 });

      await navLink.click();
      await expect(page.locator("#contact-title")).toBeInViewport();
    });
  }

  test(`[${p.lang}] no personal phone number or private email anywhere on the page`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const html = await page.content();
    expect(html).not.toMatch(/(\+34)?\s?[6-9](\s?\d){8}/);
    const emails = html.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [];
    expect(new Set(emails)).toEqual(new Set(["lmcastel.devcaos@gmail.com"]));
  });

  test.describe(`sticky header [${p.lang}]`, () => {
    // Instant jumps: with smooth scrolling the title would pass below the header mid-animation.
    test.use({ reducedMotion: "reduce" });

    test("jumping to a middle section does not hide its title under the sticky header", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(p.path);
      await page
        .getByRole("navigation", { name: p.t.nav })
        .getByRole("link", { name: p.t.skills })
        .click();
      await expect(page.locator("#skills-title")).toBeInViewport();
      const headerBottom = await page
        .locator(".site-header")
        .evaluate((el) => el.getBoundingClientRect().bottom);
      await expect
        .poll(() =>
          page
            .locator("#skills-title")
            .evaluate((el) => el.getBoundingClientRect().top),
        )
        .toBeGreaterThanOrEqual(headerBottom);
    });
  });
}
