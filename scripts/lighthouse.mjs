// Runs Lighthouse (mobile) 3 times against a URL and checks the median scores against
// the thresholds of scenario E5 in docs/idea.md. Not run in CI.
// Usage: `npm run lighthouse -- https://devcaos.github.io/` (default: local preview).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "@playwright/test";

// new URL() rejects anything that is not a URL before it reaches the command line.
const url = new URL(process.argv[2] ?? "http://localhost:4173/").href;
// Run the pinned Lighthouse CLI with this same Node, without a shell.
const lighthouseCli = path.join(
  path.dirname(
    createRequire(import.meta.url).resolve("lighthouse/package.json"),
  ),
  "cli",
  "index.js",
);
const runs = 3;
const thresholds = {
  performance: 90,
  accessibility: 95,
  "best-practices": 95,
  seo: 95,
};
const maxLcpMs = 2500;
const maxCls = 0.1;

const dir = mkdtempSync(path.join(tmpdir(), "lighthouse-"));
const results = [];
for (let run = 1; run <= runs; run++) {
  const file = path.join(dir, `run-${run}.json`);
  execFileSync(
    process.execPath,
    [
      lighthouseCli,
      url,
      "--quiet",
      "--chrome-flags=--headless=new",
      "--output=json",
      `--output-path=${file}`,
    ],
    {
      env: { ...process.env, CHROME_PATH: chromium.executablePath() },
      stdio: "inherit",
    },
  );
  const report = JSON.parse(readFileSync(file, "utf8"));
  results.push({
    scores: Object.fromEntries(
      Object.keys(thresholds).map((key) => [
        key,
        Math.round(report.categories[key].score * 100),
      ]),
    ),
    lcp: report.audits["largest-contentful-paint"].numericValue,
    cls: report.audits["cumulative-layout-shift"].numericValue,
  });
}

const median = (values) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
let failed = false;
for (const [key, min] of Object.entries(thresholds)) {
  const value = median(results.map((r) => r.scores[key]));
  const ok = value >= min;
  failed ||= !ok;
  console.log(`${ok ? "ok  " : "FAIL"}  ${key}: ${value} (min ${min})`);
}
const lcp = median(results.map((r) => r.lcp));
const cls = median(results.map((r) => r.cls));
failed ||= lcp > maxLcpMs || cls > maxCls;
console.log(
  `${lcp <= maxLcpMs ? "ok  " : "FAIL"}  LCP: ${Math.round(lcp)} ms (max ${maxLcpMs})`,
);
console.log(
  `${cls <= maxCls ? "ok  " : "FAIL"}  CLS: ${cls.toFixed(3)} (max ${maxCls})`,
);
rmSync(dir, { recursive: true, force: true });
process.exitCode = failed ? 1 : 0;
