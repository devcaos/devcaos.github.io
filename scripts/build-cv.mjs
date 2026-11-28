// Renders the CV source (cv/cv.html) to public/cv.pdf with Playwright's Chromium.
// Run it after editing the CV: `npm run cv`. Vite then serves the PDF at /cv.pdf.
import { chromium } from "@playwright/test";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "cv", "cv.html");
const output = path.join(root, "public", "cv.pdf");

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(source).href);
  await page.evaluate(() => document.fonts.ready);
  // document.fonts.check() returns true when no @font-face exists at all, so look for
  // loaded Inter faces explicitly.
  const interLoaded = await page.evaluate(() => {
    const loaded = [...document.fonts].filter(
      (face) =>
        face.family.replaceAll('"', "") === "Inter" && face.status === "loaded",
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
} finally {
  await browser.close();
}
