import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const out = "test-results";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox"],
});
const results = [];
const errors = [];
const requests = [];
try {
  for (const [device, viewport] of [
    ["desktop", { width: 1440, height: 1000 }],
    ["mobile", { width: 390, height: 844 }],
  ]) {
    const context = await browser.newContext({
      viewport,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (!r.url().startsWith("http://localhost:4173")) requests.push(r.url());
    });
    for (const route of ["", "rooms", "meetings", "neighborhood", "contact"]) {
      await page.goto(`http://localhost:4173/${route}`);
      await page.locator("h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      for (const image of await page.locator("main img").all())
        await image.scrollIntoViewIfNeeded();
      await page.locator("footer").scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForFunction(() =>
        [...document.images].every((i) => i.complete),
      );
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
        `${device}/${route} overflow`,
      );
      assert.equal(
        await page.evaluate(
          () => [...document.images].filter((i) => !i.naturalWidth).length,
        ),
        0,
      );
      await page.screenshot({
        path: `${out}/${device}-${route || "home"}.png`,
        fullPage: true,
      });
      results.push(
        `${device}: /${route} renders with no overflow or broken images`,
      );
    }
    if (device === "mobile") {
      const toggle = page.getByRole("button", { name: "Menu", exact: true });
      await toggle.click();
      await page
        .getByRole("navigation")
        .getByRole("link", { name: "Rooms", exact: true })
        .click();
      await page.waitForURL("**/rooms");
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      await toggle.click();
      await page.keyboard.press("Escape");
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      assert.equal(
        await toggle.evaluate((el) => el === document.activeElement),
        true,
      );
      results.push(
        "Mobile navigation links, close on route change, Escape and focus return pass",
      );
    }
    await page.goto("http://localhost:4173/rooms");
    await page
      .getByRole("button", { name: "Enlarge Classic King photograph" })
      .click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Tab");
    assert.equal(
      await page.evaluate(() =>
        document.querySelector("dialog").contains(document.activeElement),
      ),
      true,
    );
    await page.screenshot({ path: `${out}/${device}-gallery.png` });
    await page.keyboard.press("Escape");
    assert.equal(await page.getByRole("dialog").count(), 0);
    assert.equal(
      await page
        .getByRole("button", { name: "Enlarge Classic King photograph" })
        .evaluate((el) => el === document.activeElement),
      true,
    );
    results.push(
      `${device}: gallery dialog focus trap, Escape and trigger focus restoration pass`,
    );
    const dates = { checkin: "2030-05-10", checkout: "2030-05-12" };
    for (const [name, value] of Object.entries(dates))
      await page.locator(`[name=${name}]`).fill(value);
    await page.getByLabel("Guests", { exact: true }).selectOption("4");
    await page.getByRole("button", { name: "View sample stays" }).click();
    await page
      .getByRole("heading", { name: "Sample stays for 2 nights · 4 guests" })
      .waitFor();
    assert.equal(await page.locator(".availability-results>div").count(), 1);
    await page.screenshot({
      path: `${out}/${device}-availability.png`,
      fullPage: true,
    });
    await page.getByLabel("Check-out", { exact: true }).fill("2030-05-09");
    await page.getByRole("button", { name: "View sample stays" }).click();
    await page.getByRole("alert").waitFor();
    results.push(
      `${device}: illustrative availability, four-person occupancy filter and reversed date validation pass`,
    );
    for (const route of ["meetings", "contact"]) {
      await page.goto(`http://localhost:4173/${route}`);
      const form = page.locator(".demo-form");
      const submit = form.getByRole("button");
      await submit.click();
      assert.equal(await form.evaluate((f) => f.checkValidity()), false);
      assert.equal(await page.getByRole("status").count(), 0);
      await form.getByLabel("Your name").fill("Demo Guest");
      await form.getByLabel("Email address").fill("invalid");
      assert.equal(
        await form
          .getByLabel("Email address")
          .evaluate((e) => e.validity.typeMismatch),
        true,
      );
      await form.getByLabel("Email address").fill("guest@example.com");
      if (route === "meetings") {
        await page
          .getByRole("button", { name: "Theater · 40", exact: true })
          .click();
        assert.equal(await page.locator(".chair-grid i").count(), 40);
        await page
          .getByRole("button", { name: "Boardroom · 20", exact: true })
          .click();
        assert.equal(await page.locator(".board-chairs i").count(), 20);
        await form.getByLabel("Event date").fill("2030-06-10");
        await form.getByLabel("Attendee count").fill("41");
        assert.equal(
          await form
            .getByLabel("Attendee count")
            .evaluate((e) => e.validity.rangeOverflow),
          true,
        );
        await form.getByLabel("Attendee count").fill("20");
        await form
          .getByLabel("Guest room needs")
          .selectOption({ label: "1–10 rooms" });
      }
      await form
        .locator("textarea")
        .fill("A fictional inquiry for a browser-only demonstration.");
      await form.getByRole("checkbox").check();
      await submit.click();
      await page.getByRole("status").waitFor();
      assert.match(
        await page.getByRole("status").innerText(),
        /Nothing was sent or stored/,
      );
      await page.screenshot({
        path: `${out}/${device}-${route}-confirmation.png`,
        fullPage: true,
      });
      await page.getByRole("button", { name: "Try another demo" }).click();
      assert.equal(await page.getByLabel("Your name").inputValue(), "");
      results.push(
        `${device}: ${route} required fields, invalid email, demo confirmation and reset pass${route === "meetings" ? ", capacity validation and both layout diagrams pass" : ""}`,
      );
    }
    await page.goto("http://localhost:4173/");
    if (device === "mobile")
      await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page.getByRole("link", { name: "Find your stay" }).click();
    await page.waitForURL("**/rooms#availability");
    await page.waitForFunction(
      () =>
        document.getElementById("availability").getBoundingClientRect().top <
        innerHeight - 150,
    );
    results.push(`${device}: header availability deep link scrolls to form`);
    assert.equal(
      await page.evaluate(() => localStorage.length + sessionStorage.length),
      0,
    );
    assert.equal((await context.cookies()).length, 0);
    await context.close();
  }
  assert.equal(errors.length, 0, errors.join("\n"));
  assert.equal(
    requests.length,
    0,
    "Unexpected external requests: " + requests.join(", "),
  );
  results.push(
    "No page errors, external runtime requests, cookies, localStorage or sessionStorage",
  );
  fs.writeFileSync(
    `${out}/results.json`,
    JSON.stringify({ passed: results.length, results, errors }, null, 2),
  );
  console.log(results.join("\n"));
  console.log(`PASS: ${results.length} checks`);
} finally {
  await browser.close();
}
