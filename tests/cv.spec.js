import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";
import path from "node:path";
import { pages, downloadName } from "./pages.js";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const phonePattern = /(\+34)?\s?[6-9](\s?\d){8}/;
const emailPattern = /[\w.+-]+@[\w-]+\.[\w.]+/g;
const siteEmail = "lmcastel.devcaos@gmail.com";

// Extracts the text of every page of a PDF, as the published file really contains it.
async function pdfText(bytes) {
  const pdf = await getDocument({ data: new Uint8Array(bytes), verbosity: 0 })
    .promise;
  let text = "";
  for (let n = 1; n <= pdf.numPages; n++) {
    const content = await (await pdf.getPage(n)).getTextContent();
    text += content.items.map((item) => item.str).join(" ") + "\n";
  }
  return text;
}

const squash = (text) => text.replace(/\s+/g, "");

test("E6 the CV is served as a PDF", async ({ request }) => {
  const response = await request.get("/cv.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  const body = await response.body();
  expect(body.subarray(0, 5).toString()).toBe("%PDF-");
  expect(body.length).toBeGreaterThan(10_000);
});

for (const p of pages) {
  test(`E6 [${p.lang}] the CV download links are in the first screen and in Contact`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(p.path);
    const heroLink = page.locator(".hero").getByRole("link", { name: /CV/ });
    await expect(heroLink).toHaveAttribute("href", "/cv.pdf");
    await expect(heroLink).toHaveAttribute("download", downloadName);
    await expect(heroLink).toBeInViewport({ ratio: 1 });
    const contactLink = page
      .locator("#contacto")
      .getByRole("link", { name: /CV/ });
    await expect(contactLink).toHaveAttribute("href", "/cv.pdf");
    await expect(contactLink).toHaveAttribute("download", downloadName);
    // The only CV is in Spanish until task 8: both pages say so in the markup.
    if (p.lang === "en") {
      await expect(heroLink).toHaveAttribute("hreflang", "es");
      await expect(contactLink).toHaveAttribute("hreflang", "es");
    }
  });
}

test("E6 the CV source has no phone number and only the site email", async ({
  page,
}) => {
  await page.goto(pathToFileURL(path.resolve("cv/cv.html")).href);
  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(phonePattern);
  expect(new Set(text.match(emailPattern) ?? [])).toEqual(new Set([siteEmail]));
  expect(readFileSync("cv/cv.html", "utf8")).not.toMatch(phonePattern);
});

test("E6 the published PDF has no phone number and only the site email", async ({
  request,
}) => {
  const text = await pdfText(await (await request.get("/cv.pdf")).body());
  expect(text.length).toBeGreaterThan(500);
  expect(text).not.toMatch(phonePattern);
  expect(squash(text)).not.toMatch(/[6-9]\d{8}/);
  // Emails from the spaced text: squashing would glue them to neighbouring words.
  expect(new Set(text.match(emailPattern) ?? [])).toEqual(new Set([siteEmail]));
});

test("E6 the published PDF is up to date with cv/cv.html", async ({
  page,
  request,
}) => {
  const pdf = squash(
    await pdfText(await (await request.get("/cv.pdf")).body()),
  ).toLowerCase();
  await page.goto(pathToFileURL(path.resolve("cv/cv.html")).href);
  // Section titles (h2) are letter-spaced capitals that PDF text extraction splits; skip them.
  const source = await page.locator("body").evaluate((body) => {
    const clone = body.cloneNode(true);
    clone.querySelectorAll("h2").forEach((h) => h.remove());
    return clone.innerText;
  });
  // Compare whole lines (each block of the CV), not single words: a changed word inside
  // a sentence must make the test fail even if that word appears elsewhere in the PDF.
  const lines = source
    .split("\n")
    .map((line) => squash(line).toLowerCase())
    .filter((line) => line.length > 0);
  expect(lines.length).toBeGreaterThan(30);
  const missing = lines.filter((line) => !pdf.includes(line));
  expect(
    missing,
    "lines of cv/cv.html missing from public/cv.pdf: run `npm run cv`",
  ).toEqual([]);
});
