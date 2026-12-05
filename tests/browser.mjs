import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const out = "test-results";
const base = "http://localhost:4173";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox"],
});
const results = [];
const errors = [];
const requests = [];
const appRoutes = [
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
  "no-such-page",
];
const staticRoutes = ["credits.html"];
const forbidden =
  /\b(sample|samples|demo|demos|illustrative|placeholder|placeholders|conceptual|preview|previews|not to scale|made-up|mock|mockup|dummy)\b/i;
const iso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const plus = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return iso(d);
};
async function allCopy(page) {
  return page.evaluate(() => {
    const parts = [document.title, document.body.innerText];
    document
      .querySelectorAll("meta[content]")
      .forEach((m) => parts.push(m.content));
    document
      .querySelectorAll("[alt],[aria-label],[title],[placeholder]")
      .forEach((e) =>
        parts.push(
          e.getAttribute("alt"),
          e.getAttribute("aria-label"),
          e.getAttribute("title"),
          e.getAttribute("placeholder"),
        ),
      );
    document
      .querySelectorAll(".sr-only,.hp")
      .forEach((e) => parts.push(e.textContent));
    return parts.filter(Boolean).join("\n");
  });
}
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
      if (!r.url().startsWith(base)) requests.push(r.url());
    });
    // ---- every route renders; wording check
    for (const route of [...appRoutes, ...staticRoutes]) {
      await page.goto(`${base}/${route}`);
      await page.locator("h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      for (const image of await page.locator("img").all())
        await image.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForFunction(() =>
        [...document.images].every((i) => i.complete),
      );
      assert.equal(await page.locator("h1").count(), 1, `${route} h1 count`);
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
        `${route} broken images`,
      );
      const copy = await allCopy(page);
      const m = copy.match(forbidden);
      assert.equal(
        m,
        null,
        `${device}/${route} contains forbidden word: ${m?.[0]}`,
      );
      if (route !== "credits.html") {
        assert.equal(
          (copy.match(/fictional/gi) || []).length,
          1,
          `${device}/${route}: exactly one 'fictional' mention expected`,
        );
        assert.equal(
          await page
            .locator("footer")
            .getByText("fictional hotel concept")
            .count(),
          1,
        );
      }
      await page.screenshot({
        path: `${out}/${device}-${route.replace(".html", "") || "home"}.png`,
        fullPage: true,
      });
      results.push(
        `${device}: /${route} renders, no overflow or broken images, no forbidden wording`,
      );
    }
    // ---- header / footer content
    await page.goto(`${base}/`);
    const header = page.locator("header");
    for (const l of ["Home", "Rooms", "Meetings", "Neighborhood", "Contact"]) {
      if (device === "desktop")
        assert.equal(
          await header.getByRole("link", { name: l, exact: true }).count(),
          1,
        );
    }
    assert.equal(
      await header.locator("a.nav-cta", { hasText: "Book Now" }).count(),
      1,
    );
    assert.equal(await header.locator("a[href^='tel:']").count(), 1);
    const footer = page.locator("footer");
    for (const l of [
      "Accessibility",
      "Privacy",
      "Terms",
      "Careers",
      "Press",
      "Instagram",
      "Credits",
    ])
      assert.equal(
        await footer.getByRole("link", { name: l }).count(),
        1,
        `footer ${l}`,
      );
    assert.match(await footer.innerText(), /24 hours/);
    results.push(
      `${device}: header (Book Now, phone) and footer links/hours present`,
    );
    // newsletter
    await footer.getByRole("button", { name: "Subscribe" }).click();
    await footer.getByRole("alert").waitFor();
    await footer
      .getByLabel(/Offers and neighborhood news/)
      .fill("guest@example.com");
    await footer.getByRole("button", { name: "Subscribe" }).click();
    assert.match(await footer.getByRole("status").innerText(), /Thank you/);
    results.push(
      `${device}: newsletter validates and shows thanks (client-side only)`,
    );
    // legal pages reachable
    for (const l of ["Accessibility", "Privacy", "Terms"]) {
      await page.goto(`${base}/`);
      await page.locator("footer").getByRole("link", { name: l }).click();
      await page.waitForURL(`**/${l.toLowerCase()}`);
      assert.equal(await page.locator("h1").count(), 1);
    }
    // ---- mobile nav
    if (device === "mobile") {
      await page.goto(`${base}/`);
      const toggle = page.getByRole("button", { name: "Menu", exact: true });
      await toggle.click();
      await page
        .getByRole("navigation", { name: "Main navigation" })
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
        "mobile: navigation links, close on route change, Escape and focus return pass",
      );
    }
    // ---- Rooms: booking behavior
    await page.goto(`${base}/rooms`);
    const summary = page.locator(".summary-bar");
    const text = await summary.innerText();
    assert.match(text, /1 night · 2 guests/);
    const articles = page.locator(".room-detail");
    assert.equal(await articles.count(), 4);
    for (const a of await articles.all()) {
      const plans = await a.locator(".plan").count();
      const soldOut = await a.getByText("Sold out for these dates").count();
      assert.ok(plans === 2 || soldOut === 1, "two rate plans or sold-out");
      if (plans) {
        const t = await a.innerText();
        assert.match(t, /Flexible/);
        assert.match(t, /Advance Purchase/);
        assert.match(t, /Save 15%/);
        assert.match(t, /plus taxes and fees/);
        assert.match(t, /total for 1 night/);
      }
    }
    assert.equal(
      await page.locator("input[type=date]").count(),
      0,
      "search form is collapsed until Edit",
    );
    await summary.getByRole("button", { name: "Edit" }).click();
    const ci = page.getByLabel("Check-in", { exact: true });
    const co = page.getByLabel("Check-out", { exact: true });
    assert.equal(await ci.inputValue(), plus(0));
    assert.equal(await co.inputValue(), plus(1));
    assert.equal(await ci.getAttribute("min"), plus(0), "past dates disabled");
    await ci.fill("2030-05-10");
    assert.equal(await co.inputValue(), "2030-05-11", "checkout auto-set");
    await co.fill("2030-05-12");
    await page.getByLabel("Adults").selectOption("4");
    await page.getByRole("button", { name: "Update stay" }).click();
    await page.waitForFunction(() =>
      document
        .querySelector(".summary-bar")
        ?.innerText.includes("2 nights · 4 guests"),
    );
    assert.equal(
      await articles.count(),
      1,
      "four guests fit only Double Queen",
    );
    assert.match(await articles.first().innerText(), /Double Queen/);
    await page.screenshot({
      path: `${out}/${device}-availability.png`,
      fullPage: true,
    });
    await page.getByRole("button", { name: "Edit" }).click();
    await page.getByLabel("Adults").selectOption("2");
    await page.getByLabel("Children").selectOption("1");
    await page.getByLabel("Check-in", { exact: true }).fill("2030-05-14");
    await page.getByLabel("Check-out", { exact: true }).fill("2030-05-30");
    await page.getByRole("button", { name: "Update stay" }).click();
    await page.getByRole("alert").waitFor();
    await page.getByLabel("Check-out", { exact: true }).fill("2030-05-16");
    await page.getByRole("button", { name: "Update stay" }).click();
    await page.waitForFunction(() =>
      document
        .querySelector(".summary-bar")
        ?.innerText.includes("2 nights · 3 guests"),
    );
    results.push(
      `${device}: rooms summary bar, Edit, defaults, min date, auto checkout, guest picker, 14-night limit pass`,
    );
    // reserve flow
    const reserve = page.locator(".plan .button").first();
    if (await reserve.count()) {
      await reserve.click();
      await page.getByRole("dialog").waitFor();
      const d = await page.getByRole("dialog").innerText();
      assert.match(d, /Online reservations open soon/);
      assert.match(d, /\(619\) 555-0142/);
      await page.screenshot({ path: `${out}/${device}-reserve.png` });
      await page.keyboard.press("Escape");
      assert.equal(await page.getByRole("dialog").count(), 0);
      results.push(
        `${device}: Reserve opens call/email panel and closes with Escape`,
      );
    }
    // sold-out / low-stock states appear across dates
    let seenOut = false;
    let seenLow = false;
    for (let i = 0; i < 40 && !(seenOut && seenLow); i++) {
      await page.goto(
        `${base}/rooms?checkin=${plus(i)}&checkout=${plus(i + 2)}`,
      );
      await page.locator(".room-detail").first().waitFor();
      seenOut ||= (await page.locator(".badge.out").count()) > 0;
      seenLow ||= (await page.locator(".badge.low").count()) > 0;
    }
    assert.ok(seenOut && seenLow, "Sold out and Only N left states occur");
    results.push(`${device}: 'Only N left' and 'Sold out' states occur`);
    // gallery
    await page.goto(`${base}/rooms`);
    const enlarge = page.getByRole("button", {
      name: "Enlarge Classic King photograph",
    });
    await enlarge.click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Tab");
    assert.equal(
      await page.evaluate(() =>
        document.querySelector("dialog").contains(document.activeElement),
      ),
      true,
    );
    await page.keyboard.press("Escape");
    assert.equal(await page.getByRole("dialog").count(), 0);
    assert.equal(
      await enlarge.evaluate((el) => el === document.activeElement),
      true,
    );
    results.push(
      `${device}: gallery dialog focus containment, Escape and focus restoration pass`,
    );
    // ---- forms
    await page.goto(`${base}/contact`);
    assert.equal(
      await page.getByRole("checkbox").count(),
      0,
      "no consent checkbox on contact",
    );
    let form = page.locator("form.inquiry-form");
    await form.getByRole("button", { name: "Send message" }).click();
    assert.ok((await form.getByRole("alert").count()) >= 3, "inline errors");
    await form.getByLabel("Your name").fill("Alex Morgan");
    await form.getByLabel("Email address").fill("invalid");
    await form.getByLabel("Your message").fill("Do you have a crib?");
    await form.getByRole("button", { name: "Send message" }).click();
    assert.equal(await form.getByRole("alert").count(), 1);
    await form.getByLabel("Email address").fill("alex@example.com");
    await form.getByRole("button", { name: "Send message" }).click();
    const status = await page.getByRole("status").innerText();
    assert.match(status, /Thank you, Alex Morgan\./);
    assert.match(status, /Reference AT-\d{4}/);
    assert.match(status, /within one business day/);
    assert.doesNotMatch(
      status,
      /email (was|has been|is) sent|on its way|copy|confirmation email/i,
    );
    await page.screenshot({
      path: `${out}/${device}-contact-confirmation.png`,
      fullPage: true,
    });
    await page.getByRole("button", { name: "Send another message" }).click();
    assert.equal(await page.getByLabel("Your name").inputValue(), "");
    // FAQ
    const first = page.locator(".faq details").first();
    assert.equal(await first.getAttribute("open"), null);
    await first.locator("summary").click();
    assert.notEqual(await first.getAttribute("open"), null);
    assert.ok((await page.locator(".faq details").count()) >= 8);
    assert.match(await page.locator(".faq").innerText(), /3 pm/);
    assert.match(await page.locator(".faq").innerText(), /11 am/);
    results.push(
      `${device}: contact form inline validation, thank-you with reference, FAQ accordion pass`,
    );
    await page.goto(`${base}/meetings`);
    assert.equal(
      await page.getByRole("checkbox", { name: /understand/i }).count(),
      0,
    );
    form = page.locator("form.inquiry-form");
    await form.getByRole("button", { name: "Request a proposal" }).click();
    assert.ok((await form.getByRole("alert").count()) >= 4);
    await page
      .getByRole("button", { name: "Theater, up to 40", exact: true })
      .click();
    assert.equal(await page.locator(".chair-grid i").count(), 40);
    await page
      .getByRole("button", { name: "Boardroom, up to 20", exact: true })
      .click();
    assert.equal(await page.locator(".board-chairs i").count(), 20);
    await form.getByLabel("Your name").fill("Sam Rivera");
    await form.getByLabel("Company").fill("Northwind Partners");
    await form.getByLabel("Email address").fill("sam@northwind.example");
    await form.getByLabel("Event date").fill("2030-06-10");
    await form.getByLabel("Attendee count").fill("41");
    await form.getByRole("button", { name: "Request a proposal" }).click();
    assert.match(await form.getByRole("alert").first().innerText(), /up to 40/);
    await form.getByLabel("Attendee count").fill("20");
    await form.getByLabel("Budget range").selectOption("$2,500–$5,000");
    await form.getByRole("button", { name: "Request a proposal" }).click();
    const s2 = await page.getByRole("status").innerText();
    assert.match(s2, /Thank you, Sam Rivera\./);
    assert.match(s2, /Reference AT-\d{4}/);
    await page.screenshot({
      path: `${out}/${device}-meetings-confirmation.png`,
      fullPage: true,
    });
    results.push(
      `${device}: meetings RFP validation, capacity limit, proposal confirmation and both layout diagrams pass`,
    );
    // header Book Now deep link
    await page.goto(`${base}/`);
    if (device === "mobile")
      await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page
      .locator("header")
      .getByRole("link", { name: "Book Now" })
      .click();
    await page.waitForURL("**/rooms#availability");
    await page.waitForFunction(
      () =>
        document.getElementById("availability").getBoundingClientRect().top <
        innerHeight - 100,
    );
    // home booking bar hands off to rooms
    await page.goto(`${base}/`);
    await page
      .locator(".home-booking")
      .getByRole("button", { name: /Check availability/ })
      .click();
    await page.waitForURL("**/rooms?*");
    await page.locator(".room-detail").first().waitFor();
    results.push(`${device}: Book Now deep link and home booking bar pass`);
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
