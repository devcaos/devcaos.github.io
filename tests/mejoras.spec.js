import { test, expect } from "@playwright/test";
import { pages } from "./pages.js";

// Improvements from the design critique (task 5b, docs/planes/feat-mejoras-critica.md).

for (const p of pages) {
  for (const size of [
    { width: 390, height: 844 },
    { width: 1366, height: 768 },
  ]) {
    test(`5b [${p.lang}] certified English C1 is in the first screen at ${size.width}x${size.height}`, async ({
      page,
    }) => {
      await page.setViewportSize(size);
      await page.goto(p.path);
      const languages = page.locator(".hero__languages");
      await expect(languages).toContainText(p.t.english);
      await expect(languages).toContainText(p.t.university);
      await expect(languages).toBeInViewport({ ratio: 1 });
    });
  }

  test(`5b [${p.lang}] desktop shows the three project cards in one row`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(p.path);
    const tops = await page
      .locator("article.project")
      .evaluateAll((cards) =>
        cards.map((card) => Math.round(card.getBoundingClientRect().top)),
      );
    expect(tops).toHaveLength(3);
    expect(new Set(tops).size).toBe(1);
  });

  for (const width of [320, 390]) {
    test(`5b [${p.lang}] first-screen buttons share the same width at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(p.path);
      const widths = await page
        .locator(".hero__actions .button")
        .evaluateAll((buttons) =>
          buttons.map((b) => Math.round(b.getBoundingClientRect().width)),
        );
      expect(widths).toHaveLength(2);
      expect(widths[0]).toBe(widths[1]);
      const container = await page
        .locator(".hero__actions")
        .evaluate((el) => Math.round(el.getBoundingClientRect().width));
      expect(widths[0]).toBe(container);
    });
  }

  for (const width of [320, 390]) {
    test(`5b [${p.lang}] the mobile header fits in one row at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(p.path);
      // Worst case: a wide system font (Verdana locally, DejaVu Sans on Linux CI).
      await page.addStyleTag({
        content:
          "body { font-family: Verdana, 'DejaVu Sans', sans-serif !important; }",
      });
      const height = await page
        .locator(".site-header")
        .evaluate((header) => header.getBoundingClientRect().height);
      expect(height).toBeLessThanOrEqual(56);
      // The section links and the language switch stay reachable.
      await expect(
        page
          .getByRole("navigation", { name: p.t.nav })
          .getByRole("link", { name: p.t.contact }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: p.t.switchLabel }),
      ).toBeInViewport({ ratio: 1 });
    });
  }

  test(`5b [${p.lang}] external project links show an arrow hidden from screen readers`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const arrows = page.locator(".project__links a .external");
    await expect(arrows).toHaveCount(7);
    for (const arrow of await arrows.all()) {
      await expect(arrow).toHaveAttribute("aria-hidden", "true");
    }
    // The accessible name is unchanged by the arrow.
    const { code, demo, video, of } = p.t;
    const names = [
      `${code} ${of} Haunted Repo`,
      `${demo} ${of} Haunted Repo`,
      `${video} ${of} Haunted Repo`,
      `${code} ${of} Duly`,
      `${demo} ${of} Duly`,
      `${video} ${of} Duly`,
      `${code} ${of} mcp-bedrock-bridge`,
    ];
    for (const name of names) {
      await expect(page.getByRole("link", { name, exact: true })).toHaveCount(
        1,
      );
    }
  });

  for (const width of [864, 900, 1000]) {
    test(`5b [${p.lang}] three-column project grid has no horizontal scroll at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(p.path);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}
