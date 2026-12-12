import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3126);
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  fullyParallel: false,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "npx next start -p " + PORT,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
