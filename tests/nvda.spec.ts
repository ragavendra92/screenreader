import { nvdaTest as test } from "@guidepup/playwright";
import { expect } from "@playwright/test";

test("NVDA reads the heading", async ({ page, nvda }) => {
  await page.goto("https://integranxt.com/", { waitUntil: "load" });
  await nvda.navigateToWebContent();

  for (let i = 0; i < 30; i++) {
    await nvda.next();
  }

  const spoken = (await nvda.spokenPhraseLog()).join("\n");
  console.log(spoken);
  expect(spoken).toContain("Example Domain");
});
