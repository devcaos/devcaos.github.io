import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";
import path from "node:path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { pages } from "./pages.js";

const phonePattern = /(\+34)?\s?[6-9](\s?\d){8}/;
const emailPattern = /[\w.+-]+@[\w-]+\.[\w.]+/g;
const siteEmail = "lmcastel.devcaos@gmail.com";

// Extracts the text of every page of a PDF, as the published file really contains it.
async function pdfDocument(bytes) {
  return getDocument({ data: new Uint8Array(bytes), verbosity: 0 }).promise;
}

async function pdfText(bytes) {
  const pdf = await pdfDocument(bytes);
  let text = "";
  for (let n = 1; n <= pdf.numPages; n++) {
    const content = await (await pdf.getPage(n)).getTextContent();
    text += content.items.map((item) => item.str).join(" ") + "\n";
  }
  return text;
}

const squash = (text) => text.replace(/\s+/g, "");

// One CV per language: Spanish at /cv.pdf (cv/cv.html), English at /cv-en.pdf (cv/cv-en.html).
for (const p of pages) {
  const { cv } = p;

  test(`E6 [${p.lang}] the CV is served as a PDF`, async ({ request }) => {
    const response = await request.get(cv.href);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    const body = await response.body();
    expect(body.subarray(0, 5).toString()).toBe("%PDF-");
    expect(body.length).toBeGreaterThan(10_000);
    // The CV is a single A4 page.
    expect((await pdfDocument(body)).numPages).toBe(1);
  });

  test(`E6 [${p.lang}] the CV download links are in the first screen and in Contact`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(p.path);
    const heroLink = page.locator(".hero").getByRole("link", { name: /CV/ });
    await expect(heroLink).toHaveAttribute("href", cv.href);
    await expect(heroLink).toHaveAttribute("download", cv.download);
    await expect(heroLink).toBeInViewport({ ratio: 1 });
    const contactLink = page
      .locator("#contacto")
      .getByRole("link", { name: /CV/ });
    await expect(contactLink).toHaveAttribute("href", cv.href);
    await expect(contactLink).toHaveAttribute("download", cv.download);
  });

  test(`E6 [${p.lang}] the CV source has no phone number and only the site email`, async ({
    page,
  }) => {
    await page.goto(pathToFileURL(path.resolve(cv.source)).href);
    const text = await page.locator("body").innerText();
    expect(text).not.toMatch(phonePattern);
    expect(new Set(text.match(emailPattern) ?? [])).toEqual(
      new Set([siteEmail]),
    );
    expect(readFileSync(cv.source, "utf8")).not.toMatch(phonePattern);
  });

  test(`E6 [${p.lang}] the CV content fits its A4 page without being cut`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.goto(pathToFileURL(path.resolve(cv.source)).href);
    await page.evaluate(() => document.fonts.ready);
    // `.page` is the A4 box that clips (overflow: hidden): if the content grows, the grid
    // row grows and only `.page` shows it. 297 mm is 1122.5 px, so allow 1 px of rounding.
    const overflow = await page.evaluate(() => {
      const box = document.querySelector(".page");
      return box.scrollHeight - box.clientHeight;
    });
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test(`E6 [${p.lang}] the published PDF has no phone number and only the site email`, async ({
    request,
  }) => {
    const text = await pdfText(await (await request.get(cv.href)).body());
    expect(text.length).toBeGreaterThan(500);
    expect(text).not.toMatch(phonePattern);
    expect(squash(text)).not.toMatch(/[6-9]\d{8}/);
    // Emails from the spaced text: squashing would glue them to neighbouring words.
    expect(new Set(text.match(emailPattern) ?? [])).toEqual(
      new Set([siteEmail]),
    );
  });

  test(`E6 [${p.lang}] the published PDF is up to date with ${cv.source}`, async ({
    page,
    request,
  }) => {
    const pdf = squash(
      await pdfText(await (await request.get(cv.href)).body()),
    ).toLowerCase();
    await page.goto(pathToFileURL(path.resolve(cv.source)).href);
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
      `lines of ${cv.source} missing from public/${cv.pdf}: run \`npm run cv\``,
    ).toEqual([]);
    // The other direction: a phrase deleted from the source but still in the PDF is not
    // caught by the line check, but it changes the total amount of text (both are equal today).
    const whole = squash(await page.locator("body").innerText()).toLowerCase();
    expect(
      Math.abs(pdf.length - whole.length),
      `public/${cv.pdf} has text that ${cv.source} does not have (or the reverse): run \`npm run cv\``,
    ).toBeLessThanOrEqual(10);
  });
}
