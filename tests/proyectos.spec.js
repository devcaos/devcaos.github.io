import { test, expect } from "@playwright/test";
import { pages } from "./pages.js";

const projects = [
  {
    name: "Haunted Repo",
    code: "https://github.com/devcaos/haunted-repo",
    demo: "https://devcaos.github.io/haunted-repo/",
    video: "https://youtu.be/frjs4b9tGpM",
    links: 3,
  },
  {
    name: "Duly",
    code: "https://github.com/devcaos/duly",
    demo: "https://duly-home.vercel.app",
    video: "https://youtu.be/9Xjkxit_8rY",
    links: 3,
  },
  {
    name: "mcp-bedrock-bridge",
    code: "https://github.com/devcaos/mcp-bedrock-bridge",
    demo: null,
    video: null,
    links: 1,
  },
];

for (const p of pages) {
  test(`E2 [${p.lang}] the projects section has exactly 3 project cards`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const section = page.locator("#proyectos");
    await expect(
      section.getByRole("heading", { level: 2, name: p.t.projects }),
    ).toBeVisible();
    await expect(section.locator("article.project")).toHaveCount(3);
    await expect(section.getByRole("heading", { level: 3 })).toHaveCount(3);
  });

  for (const project of projects) {
    test(`E2 [${p.lang}] ${project.name} card has a technical challenge and the right links`, async ({
      page,
    }) => {
      await page.goto(p.path);
      const card = page.locator("article.project", {
        has: page.getByRole("heading", {
          level: 3,
          name: project.name,
          exact: true,
        }),
      });
      await expect(card).toHaveCount(1);

      const challenge = card.locator("p", { hasText: p.t.challenge });
      await expect(challenge).toHaveCount(1);
      expect((await challenge.innerText()).length).toBeGreaterThan(
        p.t.challenge.length + 20,
      );

      const link = (label) =>
        card.getByRole("link", {
          name: `${label} ${p.t.of} ${project.name}`,
          exact: true,
        });
      await expect(card.getByRole("link")).toHaveCount(project.links);
      await expect(link(p.t.code)).toHaveAttribute("href", project.code);

      if (project.demo) {
        await expect(link(p.t.demo)).toHaveAttribute("href", project.demo);
      } else {
        await expect(link(p.t.demo)).toHaveCount(0);
      }
      if (project.video) {
        await expect(link(p.t.video)).toHaveAttribute("href", project.video);
      } else {
        await expect(link(p.t.video)).toHaveCount(0);
      }
    });
  }

  test(`E2 [${p.lang}] technology tags are plain text, without skill bars or percentages`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const tags = page.locator(".tags li");
    expect(await tags.count()).toBeGreaterThan(0);
    for (const text of await tags.allInnerTexts()) {
      expect(text).not.toMatch(/\d+\s*%/);
    }
    await expect(page.locator("progress, meter")).toHaveCount(0);
    await expect(page.locator(".tags li > *")).toHaveCount(0);
  });
}
