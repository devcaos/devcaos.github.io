import { test, expect } from "@playwright/test";

// Improvements from the design critique (task 5b, docs/planes/feat-mejoras-critica.md).

for (const size of [
  { width: 390, height: 844 },
  { width: 1366, height: 768 },
]) {
  test(`5b certified English C1 is in the first screen at ${size.width}x${size.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await page.goto("/");
    const languages = page.locator(".hero__languages");
    await expect(languages).toContainText("Inglés C1 acreditado");
    await expect(languages).toBeInViewport({ ratio: 1 });
  });
}

test("5b desktop shows the three project cards in one row", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");
  const tops = await page
    .locator("article.project")
    .evaluateAll((cards) =>
      cards.map((card) => Math.round(card.getBoundingClientRect().top)),
    );
  expect(tops).toHaveLength(3);
  expect(new Set(tops).size).toBe(1);
});

for (const width of [320, 390]) {
  test(`5b first-screen buttons share the same width at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const widths = await page
      .locator(".hero__actions .button")
      .evaluateAll((buttons) =>
        buttons.map((b) => Math.round(b.getBoundingClientRect().width)),
      );
    expect(widths).toHaveLength(2);
    expect(widths[0]).toBe(widths[1]);
  });
}

test("5b the mobile header fits in one row at 390px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const height = await page
    .locator(".site-header")
    .evaluate((header) => header.getBoundingClientRect().height);
  expect(height).toBeLessThanOrEqual(56);
});

test("5b external project links show an arrow hidden from screen readers", async ({
  page,
}) => {
  await page.goto("/");
  const arrows = page.locator(".project__links a .external");
  await expect(arrows).toHaveCount(7);
  for (const arrow of await arrows.all()) {
    await expect(arrow).toHaveAttribute("aria-hidden", "true");
  }
  // The accessible name is unchanged by the arrow.
  await expect(
    page.getByRole("link", { name: "Código de Duly", exact: true }),
  ).toHaveCount(1);
});
