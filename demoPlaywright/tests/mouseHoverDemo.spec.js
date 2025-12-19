const { test } = require("@playwright/test");

test("Handling the dropDown", async ({ page }) => {
  // await page.goto("https://the-internet.herokuapp.com/dropdown");
  await page.goto("https://www.saucedemo.com/")
  await page.waitForTimeout(4000);
  // await page.selectOption("#dropdown", { value: "1" });
  // await page.selectOption("#dropdown", { label: "Option 1" });
  // await page.selectOption("#dropdown", { index: 1 });

  const abc = await page.$$("#dropdown > option"); // 3 values
  console.log(abc.length);

  page.setDefaultTimeout(5000)
  await page.goto("https://abc.com/");
  await page.getByText("Log In").hover();
  await page.getByText("Link TV Provider").click();

  await page.goto('https://the-internet.herokuapp.com/shifting_content')
  await page.getByText('Example 3: List').click({modifiers:['Shift']})

  await page.goto("https://demo.guru99.com/test/simple_context_menu.html");

  await page.getByText("right click me").click({ button: "right" });

  // await page.getByText("Double-Click Me To See Alert").dblclick();

    await page.goto("https://www.saucedemo.com/")

    await page.locator("#user-name").focus();
    await page.waitForTimeout(4000);

    await page.locator("#user-name").fill("standard_user");
    await page.waitForTimeout(4000);

});
