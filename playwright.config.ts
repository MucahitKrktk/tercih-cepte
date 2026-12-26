import { defineConfig } from "@playwright/test";

const port = process.env.PORT ?? "4174";
const url = `http://localhost:${port}${process.env.BASE_PATH ?? ""}/`;

/** Derlenmiş siteyi (out/) dener; önce `npm run build` gerekir. Bilgisayarda kurulu Chrome'u kullanır. */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 4,
  reporter: "line",
  use: { baseURL: url, channel: "chrome", locale: "tr-TR", viewport: { width: 1360, height: 900 } },
  webServer: { command: "node scripts/serve.mjs", env: { PORT: port }, url, reuseExistingServer: false },
});
