// Renders the share preview image (Open Graph, 1200x630) to public/og.png.
// Run it after changing the name or the tagline: `npm run og`.
import { chromium } from "@playwright/test";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "public", "og.png");
const font = (weight) =>
  pathToFileURL(
    path.join(root, "node_modules", "@fontsource", "inter", `${weight}.css`),
  ).href;

const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <link rel="stylesheet" href="${font(500)}" />
    <link rel="stylesheet" href="${font(800)}" />
    <style>
      html, body { margin: 0; }
      body {
        display: flex; flex-direction: column; justify-content: center;
        box-sizing: border-box; width: 1200px; height: 630px; padding: 0 96px;
        border-left: 24px solid #0f6b63; background: #fbfbf9; color: #1a1d1c;
        font-family: Inter, sans-serif;
      }
      p { margin: 0; }
      .kicker { color: #0f6b63; font-size: 28px; font-weight: 800; letter-spacing: 0.12em; }
      h1 { margin: 24px 0; font-size: 92px; font-weight: 800; line-height: 1.02; letter-spacing: -0.03em; }
      .tagline { color: #4a524f; font-size: 38px; font-weight: 500; }
    </style>
  </head>
  <body>
    <p class="kicker">PORTFOLIO · DEVCAOS.GITHUB.IO</p>
    <h1>Luis Miguel<br />Castel Osuna</h1>
    <p class="tagline">Estudiante de DAM · Busco prácticas (FCT) · Inglés C1</p>
  </body>
</html>`;

const tempDir = mkdtempSync(path.join(tmpdir(), "og-"));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  // A file:// page can load the local font files; an in-memory page (about:blank) cannot.
  const file = path.join(tempDir, "og.html");
  writeFileSync(file, html);
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  const interLoaded = await page.evaluate(() =>
    [...document.fonts].some(
      (face) =>
        face.family.replaceAll('"', "") === "Inter" && face.status === "loaded",
    ),
  );
  if (!interLoaded) {
    throw new Error(
      "Inter font not loaded: run `npm install` before `npm run og`.",
    );
  }
  await page.screenshot({ path: output });
  console.log(`Share image written to ${path.relative(root, output)}`);
} finally {
  await browser.close();
  rmSync(tempDir, { recursive: true, force: true });
}
