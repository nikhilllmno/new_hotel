import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const results = [];
try {
  for (const width of [320, 768, 1024]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    for (const route of [
      "",
      "rooms",
      "meetings",
      "neighborhood",
      "contact",
      "amenities",
      "privacy",
    ]) {
      await page.goto("http://localhost:4173/" + route);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
        `${width}px /${route}`,
      );
      results.push(`${width}px /${route}: no horizontal overflow`);
    }
    await page.close();
  }
  fs.mkdirSync("test-results", { recursive: true });
  fs.writeFileSync(
    "test-results/responsive.json",
    JSON.stringify(results, null, 2),
  );
  console.log(`PASS: ${results.length} additional responsive route checks`);
} finally {
  await browser.close();
}
