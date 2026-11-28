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
    await expect(languages).toContainText("CEALM, Universidad de Jaén");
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
    const container = await page
      .locator(".hero__actions")
      .evaluate((el) => Math.round(el.getBoundingClientRect().width));
    expect(widths[0]).toBe(container);
  });
}

for (const width of [320, 390]) {
  test(`5b the mobile header fits in one row at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    // Worst case: a wide system font (Verdana locally, DejaVu Sans on Linux CI).
    await page.addStyleTag({
      content:
        "body { font-family: Verdana, 'DejaVu Sans', sans-serif !important; }",
    });
    const height = await page
      .locator(".site-header")
      .evaluate((header) => header.getBoundingClientRect().height);
    expect(height).toBeLessThanOrEqual(56);
    // The section links stay reachable.
    await expect(
      page
        .getByRole("navigation", { name: "Secciones" })
        .getByRole("link", { name: "Contacto" }),
    ).toBeVisible();
  });
}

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
  const names = [
    "Código de Haunted Repo",
    "Demo de Haunted Repo",
    "Vídeo de Haunted Repo",
    "Código de Duly",
    "Demo de Duly",
    "Vídeo de Duly",
    "Código de mcp-bedrock-bridge",
  ];
  for (const name of names) {
    await expect(page.getByRole("link", { name, exact: true })).toHaveCount(1);
  }
});

for (const width of [864, 900, 1000]) {
  test(`5b three-column project grid has no horizontal scroll at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
