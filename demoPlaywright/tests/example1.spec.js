const { test, expect, chromium } = require('@playwright/test');

test('home page', async ( ) => {
  const browser = await chromium.launch()
  const context1 = await browser.newContext();
  const page = await context1.newPage();
  await page.goto('https://www.google.com/');
  const pageURL = page.url();
  console.log("The URL is", pageURL);
  const pageTitle = page.title();
  console.log("The title is", pageTitle);
  await expect(page).toHaveTitle("Google");

  // Create a new incognito browser context
  // Create a new page inside context.
  const context2 = await browser.newContext();
  const page1 = await context2.newPage();
  await page1.goto('https://www.google.com/');
  const pageTitle1 = page1.title();
  console.log("The title is", pageTitle1);
  await expect(page1).toHaveTitle("Google");
  // Dispose context once it's no longer needed.
  // await context2.close();
  // await page.waitForTimeout(3000);
  // await page1.close()
});
