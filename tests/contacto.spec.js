import { test, expect } from "@playwright/test";

test("E3 technologies: at most 12, plain text, no percentages", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#tecnologias");
  await expect(
    section.getByRole("heading", { level: 2, name: "Tecnologías" }),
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

test("E4 contact links are exact", async ({ page }) => {
  await page.goto("/");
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
  await expect(contact.getByRole("link")).toHaveCount(3);
});

for (const size of [
  { width: 390, height: 844 },
  { width: 1366, height: 768 },
]) {
  test(`E4 contact is one click away from the first screen at ${size.width}x${size.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await page.goto("/");

    const navLink = page
      .getByRole("navigation", { name: "Secciones" })
      .getByRole("link", {
        name: "Contacto",
      });
    await expect(navLink).toBeInViewport({ ratio: 1 });

    await navLink.click();
    await expect(page.locator("#contact-title")).toBeInViewport();
    const headerBottom = await page
      .locator(".site-header")
      .evaluate((el) => el.getBoundingClientRect().bottom);
    const titleTop = await page
      .locator("#contact-title")
      .evaluate((el) => el.getBoundingClientRect().top);
    expect(titleTop).toBeGreaterThanOrEqual(headerBottom);
  });
}

test("no personal phone number or private email anywhere on the page", async ({
  page,
}) => {
  await page.goto("/");
  const html = await page.content();
  expect(html).not.toMatch(/(\+34)?\s?[6-9](\s?\d){8}/);
  const emails = html.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [];
  expect(new Set(emails)).toEqual(new Set(["lmcastel.devcaos@gmail.com"]));
});

test("jumping to a middle section does not hide its title under the sticky header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Secciones" })
    .getByRole("link", { name: "Tecnologías" })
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
