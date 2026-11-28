import { test, expect } from "@playwright/test";

test("web declares it was built with AI agents and links to the repo", async ({
  page,
}) => {
  await page.goto("/");
  const footer = page.locator("footer.site-footer");
  await expect(footer).toContainText("agentes de IA");
  await expect(footer.getByRole("link")).toHaveAttribute(
    "href",
    "https://github.com/devcaos/devcaos.github.io",
  );
});
