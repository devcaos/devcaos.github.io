// Renders the favicon design (public/favicon.svg) to public/apple-touch-icon.png (180x180)
// and public/favicon.ico (32x32 PNG inside an ICO file), for Safari and old browsers that
// do not use the SVG. Run it after changing the favicon: `npm run icons`.
import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { readFileSync, writeFileSync } from "node:fs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");

// The design comes from favicon.svg, so changing it and running `npm run icons` updates
// both files. iOS applies its own rounded mask, so the Apple icon is a full square (no
// rounded corners, no transparency); the .ico keeps the rounded corners of the SVG.
const svg = readFileSync(path.join(publicDir, "favicon.svg"), "utf8");
const mark = (rx) => {
  const drawn = svg
    .replace(/<svg /, '<svg width="100%" height="100%" ')
    .replace(/ rx="[^"]*"/, ` rx="${rx}"`);
  if (!drawn.includes(`rx="${rx}"`)) {
    throw new Error("favicon.svg needs a <rect> with an rx attribute.");
  }
  return drawn;
};

const render = async (browser, size, rx, transparent) => {
  const page = await browser.newPage({
    viewport: { width: size, height: size },
  });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${mark(rx)}</body></html>`,
  );
  const png = await page.screenshot({ omitBackground: transparent });
  await page.close();
  return png;
};

// An ICO file can hold a PNG image: 6-byte header, one 16-byte directory entry, then the PNG.
const ico = (png, size) => {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  header.writeUInt8(size, 6); // width
  header.writeUInt8(size, 7); // height
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14); // image size
  header.writeUInt32LE(22, 18); // image offset
  return Buffer.concat([header, png]);
};

const browser = await chromium.launch();
try {
  writeFileSync(
    path.join(publicDir, "apple-touch-icon.png"),
    await render(browser, 180, 0, false),
  );
  writeFileSync(
    path.join(publicDir, "favicon.ico"),
    ico(await render(browser, 32, 7, true), 32),
  );
  console.log(
    "Icons written to public/apple-touch-icon.png and public/favicon.ico",
  );
} finally {
  await browser.close();
}
