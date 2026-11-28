// Checks every external link in index.html against the real sites (not run in CI,
// so the build does not depend on other people's websites). Usage: `npm run links`.
// LinkedIn blocks automated requests (status 999), so its links are only listed.
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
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
    console.log(`FAIL  ${error.name}  ${url}`);
  }
}

console.log(`${urls.length} links, ${failures} failing`);
process.exitCode = failures === 0 ? 0 : 1;
