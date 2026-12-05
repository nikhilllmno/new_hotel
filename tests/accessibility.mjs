import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const reports = [];
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 1000 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    for (const route of [
      "",
      "rooms",
      "meetings",
      "neighborhood",
      "contact",
      "amenities",
      "accessibility",
      "privacy",
      "terms",
      "careers",
      "press",
    ]) {
      await page.goto(`http://localhost:4173/${route}`);
      await page.evaluate(() => document.fonts.ready);
      const report = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      reports.push({
        width,
        route: "/" + route,
        violations: report.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.map((n) => ({
            html: n.html,
            summary: n.failureSummary,
          })),
        })),
      });
    }
    await page.close();
  }
  fs.writeFileSync(
    "test-results/accessibility.json",
    JSON.stringify(reports, null, 2),
  );
  const failures = reports.filter((r) => r.violations.length);
  console.log(
    JSON.stringify(
      failures.length ? failures : { passed: reports.length, violations: 0 },
      null,
      2,
    ),
  );
  if (failures.length) process.exitCode = 1;
} finally {
  await browser.close();
}
