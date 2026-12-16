import { test, expect } from "@playwright/test";

test("homepage dates, poster dimensions and individual post headings", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Rum and Popcorn");
  await expect(page.locator("main h2 + time")).toHaveCount(5);
  const title = page.locator("main h2 a").first();
  const date = await page.locator("main time").first().innerText();
  await title.click();
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("main h1 + time")).toHaveText(date);
  await page.goto("/2026/11/minotaur/");
  const poster = page.locator("main img").first();
  await expect(poster).toHaveAttribute("srcset", /400w, .*500w/);
  await expect(poster).toHaveCSS("width", "500px");
  await expect(poster).toHaveCSS("height", "725px");
});

test("theme follows system, persists overrides and works from the mobile menu", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const theme = page.getByRole("combobox", { name: "Theme" });
  const body = page.locator("body");
  await expect(body).toHaveCSS("background-color", "rgb(32, 43, 56)");
  await theme.selectOption("light");
  await page.reload();
  await expect(body).toHaveCSS("background-color", "rgb(255, 250, 250)");
  await page.setViewportSize({ width: 320, height: 640 });
  await page.getByText("Menu", { exact: true }).click();
  await expect(theme).toHaveValue("light");
  for (const count of await page
    .locator(".mobile-menu .category-count")
    .allTextContents()) {
    expect(count.trim()).toMatch(/^— (1 post|(?!1 )\d+ posts)$/);
  }
  await theme.selectOption("system");
  await expect(body).toHaveCSS("background-color", "rgb(32, 43, 56)");
  await page.emulateMedia({ colorScheme: "light" });
  await theme.selectOption("dark");
  await expect(body).toHaveCSS("background-color", "rgb(32, 43, 56)");
  expect(await body.evaluate((el) => el.scrollWidth)).toBe(320);
});
