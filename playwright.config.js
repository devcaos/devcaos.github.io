import { defineConfig, devices } from "@playwright/test";

// Tests run against the production build served by `vite preview`.
// `npm run check` builds first; to run tests alone: `npm run build && npm test`.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://localhost:4173",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    // Layout tests again on an emulated phone (touch, device pixel ratio, mobile viewport rules).
    {
      name: "mobile",
      use: { ...devices["Pixel 7"] },
      testMatch: /(nucleo|contacto|idiomas)\.spec\.js/,
      // Desktop sizes would only repeat the desktop project.
      grepInvert: /1366|1920/,
    },
  ],
  webServer: {
    command: "npm run preview",
    url: "http://localhost:4173",
    reuseExistingServer: !process.env.CI,
  },
});
