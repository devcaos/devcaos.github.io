import { test, expect } from "@playwright/test";
import { pages } from "./pages.js";

const [es, en] = pages;

// Spanish words that must not appear in the visible text of the English page.
// Names such as "Córdoba" or "Jaén" are legitimate there, so there is no accent regex.
const spanishWords = [
  "prácticas",
  "Estudiante",
  "Proyectos",
  "Reto técnico",
  "Descargar",
  "Tecnologías",
  "Contacto",
  "Código",
];

test("E8 /en/ is served in English and / in Spanish", async ({
  page,
  request,
}) => {
  expect((await request.get("/en/")).status()).toBe(200);
  await page.goto(en.path);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto(es.path);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

for (const size of [
  { width: 390, height: 844 },
  { width: 1366, height: 768 },
]) {
  test(`E8 the English first screen has the name, DAM and internship at ${size.width}x${size.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await page.goto(en.path);
    for (const locator of [
      page.getByRole("heading", { level: 1, name: "Luis Miguel Castel Osuna" }),
      page.locator(".hero__studies", { hasText: "DAM" }),
      page.locator(".hero__goal", { hasText: "internship" }),
    ]) {
      await expect(locator).toBeInViewport({ ratio: 1 });
    }
  });
}

test("E8 both pages have the same structure and the same external links", async ({
  page,
}) => {
  const summary = async (path) => {
    await page.goto(path);
    return page.evaluate(() => ({
      sections: document.querySelectorAll("main > section").length,
      cards: document.querySelectorAll("article.project").length,
      technologies: document.querySelectorAll("#tecnologias .tags li").length,
      projectTags: document.querySelectorAll("article.project .tags li").length,
      externalLinks: [
        ...new Set(
          [...document.querySelectorAll('a[href^="http"], a[href^="mailto:"]')]
            .map((a) => a.getAttribute("href"))
            .sort(),
        ),
      ],
    }));
  };
  const spanish = await summary(es.path);
  const english = await summary(en.path);
  expect(spanish.sections).toBe(4);
  expect(english).toEqual(spanish);
});

for (const p of pages) {
  const other = pages.find((candidate) => candidate !== p);

  test(`E8 [${p.lang}] declares canonical and hreflang alternates`, async ({
    page,
  }) => {
    await page.goto(p.path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      p.canonical,
    );
    const alternate = (hreflang) =>
      page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`);
    await expect(alternate("es")).toHaveAttribute("href", es.canonical);
    await expect(alternate("en")).toHaveAttribute("href", en.canonical);
    await expect(alternate("x-default")).toHaveAttribute("href", es.canonical);
  });

  for (const size of [
    { width: 320, height: 844 },
    { width: 390, height: 844 },
  ]) {
    test(`E8 [${p.lang}] the language switch is in the first screen at ${size.width}x${size.height} and goes to the other page`, async ({
      page,
    }) => {
      await page.setViewportSize(size);
      await page.goto(p.path);
      const switcher = page.getByRole("link", { name: p.t.switchLabel });
      await expect(switcher).toHaveText(p.t.switchText);
      await expect(switcher).toHaveAttribute("href", p.otherPath);
      await expect(switcher).toHaveAttribute("hreflang", p.t.otherLang);
      await expect(switcher).toHaveAttribute("lang", p.t.otherLang);
      await expect(switcher).toBeInViewport({ ratio: 1 });
      // It is not one of the section links.
      await expect(
        page
          .getByRole("navigation", { name: p.t.nav })
          .locator("ul")
          .getByRole("link", { name: p.t.switchLabel }),
      ).toHaveCount(0);

      await switcher.click();
      await expect(page).toHaveURL(new RegExp(`${other.path}$`));
      await expect(page.locator("html")).toHaveAttribute("lang", other.lang);
    });
  }
}

test("E8 the visible text of /en/ has no Spanish words", async ({ page }) => {
  await page.goto(en.path);
  const text = await page.locator("body").innerText();
  for (const word of spanishWords) {
    expect(text, `Spanish word "${word}" found on /en/`).not.toMatch(
      new RegExp(`\\b${word}\\b`),
    );
  }
});
