import { test, expect } from "@playwright/test";

const projects = [
  {
    name: "Haunted Repo",
    code: "https://github.com/devcaos/haunted-repo",
    demo: "https://devcaos.github.io/haunted-repo/",
    video: "https://youtu.be/frjs4b9tGpM",
  },
  {
    name: "Duly",
    code: "https://github.com/devcaos/duly",
    demo: "https://duly-home.vercel.app",
    video: "https://youtu.be/9Xjkxit_8rY",
  },
  {
    name: "mcp-bedrock-bridge",
    code: "https://github.com/devcaos/mcp-bedrock-bridge",
    demo: null,
    video: null,
  },
];

test("E2 the projects section has exactly 3 project cards", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#proyectos");
  await expect(
    section.getByRole("heading", { level: 2, name: "Proyectos" }),
  ).toBeVisible();
  await expect(section.locator("article.project")).toHaveCount(3);
});

for (const project of projects) {
  test(`E2 ${project.name} card has a technical challenge and the right links`, async ({
    page,
  }) => {
    await page.goto("/");
    const card = page.locator("article.project", {
      has: page.getByRole("heading", {
        level: 3,
        name: project.name,
        exact: true,
      }),
    });
    await expect(card).toHaveCount(1);

    const challenge = card.locator("p", { hasText: "Reto técnico:" });
    await expect(challenge).toHaveCount(1);
    expect((await challenge.innerText()).length).toBeGreaterThan(
      "Reto técnico:".length + 20,
    );

    const link = (label) =>
      card.getByRole("link", {
        name: `${label} de ${project.name}`,
        exact: true,
      });
    await expect(link("Código")).toHaveAttribute("href", project.code);

    if (project.demo) {
      await expect(link("Demo")).toHaveAttribute("href", project.demo);
    } else {
      await expect(link("Demo")).toHaveCount(0);
    }
    if (project.video) {
      await expect(link("Vídeo")).toHaveAttribute("href", project.video);
    } else {
      await expect(link("Vídeo")).toHaveCount(0);
    }
  });
}

test("E3 technology tags have no skill bars or percentages", async ({
  page,
}) => {
  await page.goto("/");
  const tags = page.locator(".tags li");
  expect(await tags.count()).toBeGreaterThan(0);
  for (const text of await tags.allInnerTexts()) {
    expect(text).not.toMatch(/\d+\s*%/);
  }
  await expect(page.locator("progress, meter")).toHaveCount(0);
});
