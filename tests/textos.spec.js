import { test, expect } from "@playwright/test";
import { pages } from "./pages.js";

for (const p of pages) {
  test(`[${p.lang}] web declares it was built with AI agents and links to the repo`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const footer = page.locator("footer.site-footer");
    await expect(footer).toContainText(p.t.ai);
    await expect(footer.getByRole("link")).toHaveAttribute(
      "href",
      "https://github.com/devcaos/devcaos.github.io",
    );
  });
}
