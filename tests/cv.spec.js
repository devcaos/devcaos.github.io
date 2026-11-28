import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";
import path from "node:path";

const phonePattern = /(\+34)?\s?[6-9](\s?\d){8}/;

test("E6 the CV is served as a PDF", async ({ request }) => {
  const response = await request.get("/cv.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  const body = await response.body();
  expect(body.subarray(0, 5).toString()).toBe("%PDF-");
  expect(body.length).toBeGreaterThan(10_000);
});

test("E6 the CV download links are in the first screen and in Contacto", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const heroLink = page.locator(".hero").getByRole("link", { name: /CV/ });
  await expect(heroLink).toHaveAttribute("href", "/cv.pdf");
  await expect(heroLink).toBeInViewport({ ratio: 1 });
  await expect(
    page.locator("#contacto").getByRole("link", { name: /CV/ }),
  ).toHaveAttribute("href", "/cv.pdf");
});

test("E6 the CV source has no phone number and only the site email", async ({
  page,
}) => {
  await page.goto(pathToFileURL(path.resolve("cv/cv.html")).href);
  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(phonePattern);
  const emails = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [];
  expect(new Set(emails)).toEqual(new Set(["lmcastel.devcaos@gmail.com"]));
  expect(readFileSync("cv/cv.html", "utf8")).not.toMatch(phonePattern);
});
