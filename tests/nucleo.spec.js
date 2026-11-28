import { test, expect } from "@playwright/test";

const firstScreenSizes = [
  { width: 390, height: 844 },
  { width: 1366, height: 768 },
];

for (const size of firstScreenSizes) {
  test(`E1 name, studies and internship goal are in the first screen at ${size.width}x${size.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await page.goto("/");

    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toHaveText("Luis Miguel Castel Osuna");
    await expect(heading).toBeInViewport({ ratio: 1 });

    const studies = page.getByText(
      "Desarrollo de Aplicaciones Multiplataforma",
    );
    await expect(studies).toBeVisible();
    await expect(studies).toBeInViewport({ ratio: 1 });

    const goal = page.locator(".hero__goal");
    await expect(goal).toContainText("prácticas");
    await expect(goal).toBeInViewport({ ratio: 1 });
  });

  test(`E7 GitHub link is in the first screen at ${size.width}x${size.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await page.goto("/");

    const github = page.locator(".hero").getByRole("link", { name: /github/i });
    await expect(github).toHaveAttribute("href", "https://github.com/devcaos");
    await expect(github).toBeInViewport({ ratio: 1 });
  });
}

for (const width of [320, 390, 1366, 1920]) {
  test(`E5 no horizontal scroll at ${width}px wide`, async ({ page }) => {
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

test("page declares Spanish and supports light and dark schemes", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute(
    "content",
    "light dark",
  );
});
