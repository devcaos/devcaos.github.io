import { test, expect } from "@playwright/test";
import { pages } from "./pages.js";

test("E5 robots.txt and sitemap.xml are served and valid", async ({
  request,
}) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(robots.headers()["content-type"]).toContain("text/plain");
  const robotsText = await robots.text();
  expect(robotsText).toContain("User-agent: *");
  expect(robotsText).toContain(
    "Sitemap: https://devcaos.github.io/sitemap.xml",
  );

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const sitemapText = await sitemap.text();
  for (const p of pages) {
    expect(sitemapText).toContain(`<loc>${p.canonical}</loc>`);
    expect(sitemapText).toContain(`hreflang="${p.lang}" href="${p.canonical}"`);
  }
});

for (const p of pages) {
  test(`E5 [${p.lang}] favicon is declared and served`, async ({
    page,
    request,
  }) => {
    await page.goto(p.path);
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
      "href",
      "/favicon.svg",
    );
    const icon = await request.get("/favicon.svg");
    expect(icon.status()).toBe(200);
    expect(icon.headers()["content-type"]).toContain("image/svg+xml");
  });
}

for (const p of pages) {
  test(`E5 [${p.lang}] apple-touch-icon is declared and served as a 180x180 PNG`, async ({
    page,
    request,
  }) => {
    await page.goto(p.path);
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
      "href",
      "/apple-touch-icon.png",
    );
    const icon = await request.get("/apple-touch-icon.png");
    expect(icon.status()).toBe(200);
    expect(icon.headers()["content-type"]).toContain("image/png");
    const body = await icon.body();
    expect(body.readUInt32BE(16)).toBe(180);
    expect(body.readUInt32BE(20)).toBe(180);
    // Colour type 2 is RGB without an alpha channel: iOS needs an opaque square.
    expect(body[25]).toBe(2);
  });
}

test("E5 /favicon.ico is served (old browsers ask for it without a link)", async ({
  request,
}) => {
  const icon = await request.get("/favicon.ico");
  expect(icon.status()).toBe(200);
  expect(icon.headers()["content-type"]).toContain("image/");
  // ICO header: reserved 0, type 1 (icon), one image.
  const body = await icon.body();
  expect([
    body.readUInt16LE(0),
    body.readUInt16LE(2),
    body.readUInt16LE(4),
  ]).toEqual([0, 1, 1]);
});

for (const p of pages) {
  test(`E5 [${p.lang}] share preview (Open Graph) is complete and its image exists`, async ({
    page,
    request,
  }) => {
    await page.goto(p.path);
    const meta = (property) => page.locator(`meta[property="${property}"]`);
    await expect(meta("og:title")).toHaveAttribute(
      "content",
      /Luis Miguel Castel Osuna/,
    );
    await expect(meta("og:description")).toHaveAttribute(
      "content",
      p.t.ogDescription,
    );
    await expect(meta("og:url")).toHaveAttribute("content", p.canonical);
    await expect(meta("og:locale")).toHaveAttribute("content", p.t.ogLocale);
    await expect(meta("og:locale:alternate")).toHaveAttribute(
      "content",
      p.lang === "es" ? "en_US" : "es_ES",
    );
    await expect(meta("og:image")).toHaveAttribute("content", p.ogImage);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      p.canonical,
    );

    const image = await request.get(new URL(p.ogImage).pathname);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toContain("image/png");
    const body = await image.body();
    // PNG header: width and height are big-endian integers at bytes 16-23.
    expect(body.readUInt32BE(16)).toBe(1200);
    expect(body.readUInt32BE(20)).toBe(630);
  });
}

for (const p of pages) {
  test(`E5 [${p.lang}] no console errors and no failed requests on load`, async ({
    page,
  }) => {
    const problems = [];
    page.on("console", (message) => {
      if (message.type() === "error")
        problems.push(`console: ${message.text()}`);
    });
    page.on("response", (response) => {
      if (response.status() >= 400)
        problems.push(`${response.status()} ${response.url()}`);
    });
    page.on("requestfailed", (request) =>
      problems.push(`failed ${request.url()}: ${request.failure()?.errorText}`),
    );
    await page.goto(p.path, { waitUntil: "networkidle" });
    expect(problems).toEqual([]);
  });
}
