import { test, expect } from "@playwright/test";
import { skills, projects, profile } from "../src/data";

for (const width of [320, 360, 375, 390, 414, 768, 1024, 1440, 1920]) {
  test("profile at " + width, async ({ browser }) => {
    const mobile = width < 768;
    const page = await browser.newPage({
      viewport: { width, height: mobile ? 630 : 900 },
      hasTouch: mobile,
      colorScheme: "light",
      reducedMotion: "reduce",
    });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.goto("http://127.0.0.1:4173");
    const btn = (name: string) =>
      page.getByRole("button", { name, exact: true });
    const fits = async () =>
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            [...document.querySelectorAll(".face,nav a,dialog[open]")].every(
              (e) => e.scrollWidth <= e.clientWidth + 1,
            ),
        ),
      ).toBe(true);
    await expect(
      page.getByRole("heading", { name: profile.name }),
    ).toBeVisible();
    await page.waitForFunction(() => document.images[0]?.naturalWidth > 0);
    await page.evaluate(() => document.fonts.ready);
    await fits();
    await page.keyboard.press("Tab");
    await expect(btn("Switch to dark mode")).toBeFocused();
    await page.keyboard.press("Space");
    await page.reload();
    await expect(btn("Switch to light mode")).toBeVisible();
    for (const [i, skill] of skills.entries()) {
      const trigger = btn(skill.name);
      if (mobile) await trigger.tap();
      else await trigger.click();
      const modal = page.getByRole("dialog", { name: skill.name });
      await expect(modal).toContainText(projects[skill.id].title);
      if (skill.id === "smartExpense")
        await expect(modal.getByRole("link")).toHaveAttribute(
          "href",
          "https://github.com/YUGTHAKKAR158/SmartExpense",
        );
      await fits();
      await expect(btn("Close details")).toBeFocused();
      await page.keyboard.press("Shift+Tab");
      expect(
        await modal.evaluate((el) => el.contains(document.activeElement)),
      ).toBe(true);
      if (i % 3 === 0) await page.keyboard.press("Escape");
      else if (i % 3 === 1) await page.mouse.click(2, 2);
      else await btn("Close details").click();
      await expect(trigger).toBeFocused();
    }
    for (const [name, url] of Object.entries({
      Email: "mailto:" + profile.email,
      LinkedIn: profile.linkedin,
      GitHub: profile.github,
    })) {
      await expect(
        page.getByRole("link", { name, exact: true }),
      ).toHaveAttribute("href", url);
    }
    expect(
      await page
        .locator("nav a")
        .evaluateAll(
          (links) =>
            new Set(links.map((l) => l.getBoundingClientRect().top)).size,
        ),
    ).toBe(1);
    await expect(btn("Back to Profile")).toHaveCount(0);
    await btn("Explore My Work").click();
    await expect(
      page.getByRole("heading", { name: "Explore My Work" }),
    ).toBeFocused();
    await fits();
    await expect(btn("Copy email")).toHaveCount(0);
    const internship = page.getByRole("region", { name: "Experience" });
    await expect(internship).toContainText("Software Development Intern");
    await expect(internship).toContainText("Metaqualt Software Pvt. Ltd.");
    await expect(internship).toContainText("May–July 2026");
    await expect(internship.locator(".tags span")).toHaveCount(5);
    await expect(page.getByRole("link").first()).toHaveAttribute(
      "href",
      "https://github.com/YUGTHAKKAR158/DevPilot-AI",
    );
    await expect(page.getByText("Private Repository")).toBeVisible();
    await expect(page.getByRole("link").nth(1)).toHaveAttribute(
      "href",
      "https://github.com/YUGTHAKKAR158/SmartExpense",
    );
    await btn("Back to Profile").click();
    await expect(btn("Explore My Work")).toBeFocused();
    await btn("Switch to light mode").click();
    expect(errors).toEqual([]);
    await page.close();
  });
}
test("animated portfolio and copy feedback", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.evaluate(() => {
    let value = "";
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          value = text;
        },
        readText: async () => value,
      },
    });
  });
  const copy = page.getByLabel("Copy email");
  await copy.click();
  await expect(page.getByRole("status")).toHaveText("Email copied!");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    profile.email,
  );
  await expect(page.getByRole("status")).toBeEmpty();
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await copy.click();
  await expect(page.getByRole("status")).toContainText("manually");
  await page.getByText("Python", { exact: true }).first().click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "dark.png", fullPage: true });
  await page.getByLabel("Switch to light mode").click();
  await page.setViewportSize({ width: 800, height: 860 });
  await page.waitForTimeout(950);
  await page.screenshot({ path: "light.png", fullPage: true });
  await page.getByRole("button", { name: "Explore My Work" }).click();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "portfolio.png", fullPage: true });
  await page.getByText("Back to Profile").click();
  await page.waitForTimeout(1000);
  await expect(copy).toBeEnabled();
});
for (const width of [390, 1440]) {
  test("card interpolates height both ways at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 660 : 920 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const card = page.locator("article");
    await card.waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(650);
    const height = () => card.evaluate((el) => el.offsetHeight);
    const front = await height();
    for (const label of ["Explore My Work", "Back to Profile"]) {
      const before = await height();
      await page.getByRole("button", { name: label }).click();
      const middle = await card.evaluate((el) => {
        const anim = el
          .getAnimations()
          .find(
            (a) =>
              a.effect instanceof KeyframeEffect &&
              a.effect.getKeyframes().some((k) => "height" in k),
          );
        if (!anim) throw Error("Missing height animation");
        anim.currentTime = 425;
        return el.offsetHeight;
      });
      await page.waitForTimeout(950);
      const after = await height();
      expect(middle).toBeGreaterThan(Math.min(before, after));
      expect(middle).toBeLessThan(Math.max(before, after));
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
    expect(await height()).toBe(front);
  });
}

for (const [width, height] of [
  [320, 568],
  [390, 844],
  [414, 896],
]) {
  test("mobile flip preserves scroll at " + width, async ({ browser }) => {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: true,
      hasTouch: true,
      reducedMotion: "no-preference",
    });
    await page.goto("http://127.0.0.1:4173");
    await page.locator(".front .turn").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(650);
    let original = 0;
    for (const side of ["front", "back"]) {
      await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(100);
      const before = await page.evaluate(() => scrollY);
      if (side === "front") original = before;
      await page.evaluate(() => {
        const stage = document.querySelector(".stage")!;
        const samples: number[][] = [];
        Object.assign(window, { samples });
        function track() {
          samples.push([
            performance.now(),
            scrollY,
            stage.getBoundingClientRect().top,
          ]);
          if (performance.now() - samples[0][0] < 1100)
            requestAnimationFrame(track);
        }
        track();
      });
      await page.locator("." + side + " .turn").tap();
      await page.waitForTimeout(1150);
      const samples = await page.evaluate(
        () => (window as Window & { samples: number[][] }).samples,
      );
      for (let i = 1; i < samples.length; i++) {
        const [time, y, top] = samples[i],
          [prev, lastY, lastTop] = samples[i - 1];
        const limit = 5 + 1.6 * (time - prev);
        expect(
          Math.max(Math.abs(y - lastY), Math.abs(top - lastTop)),
        ).toBeLessThan(limit);
      }
      expect(await page.evaluate(() => scrollY)).toBe(
        side === "front" ? 0 : original,
      );
    }
    await page.close();
  });
}
