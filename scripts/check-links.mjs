// Checks every external link in index.html, en/index.html and cv/cv.html against the real sites (not run in CI,
// so the build does not depend on other people's websites). Usage: `npm run links`.
// LinkedIn blocks automated requests (status 999), so its links are only listed.
import { readFileSync } from "node:fs";

// Both pages and both CV sources (the published PDF is generated from it).
const html = [
  "../index.html",
  "../en/index.html",
  "../cv/cv.html",
  "../cv/cv-en.html",
]
  .map((file) => readFileSync(new URL(file, import.meta.url), "utf8"))
  .join("\n");
const urls = [
  ...new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1])),
];

let failures = 0;
for (const url of urls) {
  if (url.includes("linkedin.com")) {
    console.log(`skip  ${url} (LinkedIn blocks automated requests)`);
    continue;
  }
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
    });
    const ok = response.status >= 200 && response.status < 400;
    if (!ok) failures++;
    console.log(`${ok ? "ok  " : "FAIL"}  ${response.status}  ${url}`);
  } catch (error) {
    failures++;
    console.log(`FAIL  ${error.cause?.code ?? error.message}  ${url}`);
  }
}

console.log(`${urls.length} links, ${failures} failing`);
process.exitCode = failures === 0 ? 0 : 1;
