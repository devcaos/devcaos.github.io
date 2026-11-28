// Renders the CV sources (cv/cv.html, cv/cv-en.html) to public/cv.pdf and public/cv-en.pdf
// with Playwright's Chromium. Run it after editing a CV: `npm run cv` (both) or
// `npm run cv -- en` / `npm run cv -- es` (only one, so the other PDF stays untouched).
// Vite serves the PDFs.
import { chromium } from "@playwright/test";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const all = {
  es: { source: "cv.html", output: "cv.pdf" },
  en: { source: "cv-en.html", output: "cv-en.pdf" },
};
const only = process.argv[2];
if (only !== undefined && !Object.hasOwn(all, only)) {
  throw new Error(
    `Unknown language "${only}": use es or en, or no argument for both.`,
  );
}
const cvs = only ? [all[only]] : Object.values(all);

const browser = await chromium.launch();
try {
  for (const cv of cvs) {
    const source = path.join(root, "cv", cv.source);
    const output = path.join(root, "public", cv.output);
    const page = await browser.newPage();
    await page.goto(pathToFileURL(source).href);
    await page.evaluate(() => document.fonts.ready);
    // document.fonts.check() returns true when no @font-face exists at all, so look for
    // loaded Inter faces explicitly.
    const interLoaded = await page.evaluate(() => {
      const loaded = [...document.fonts].filter(
        (face) =>
          face.family.replaceAll('"', "") === "Inter" &&
          face.status === "loaded",
      );
      return ["400", "600", "800"].every((weight) =>
        loaded.some((face) => face.weight === weight),
      );
    });
    if (!interLoaded) {
      throw new Error(
        "Inter font not loaded: run `npm install` before `npm run cv`.",
      );
    }
    await page.pdf({
      path: output,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });
    console.log(`CV written to ${path.relative(root, output)}`);
    await page.close();
  }
} finally {
  await browser.close();
}
