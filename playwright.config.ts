import { devices } from "@playwright/test";
import { withGuidepup } from "@guidepup/playwright";

export default withGuidepup({
  timeout: 5 * 60 * 1000,
  projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } }],
});
