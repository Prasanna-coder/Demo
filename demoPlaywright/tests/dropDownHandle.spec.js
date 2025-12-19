const { test } = require("@playwright/test");

test("Handling the dropDown", async ({ page }) => {

  // await page.goto("https://the-internet.herokuapp.com/dropdown");
  await page.goto("https://demo.guru99.com/test/simple_context_menu.html")
  await page.waitForTimeout(4000);

  // await page.selectOption("#dropdown", {value : "1"} )

  // await page.selectOption("#dropdown",{label: "Option 2"}) 
  
  // await page.selectOption("#dropdown",{index: 1})

  // const abc = await (await page.$$("#dropdown > option"))
  // console.log("the length is",abc.length)

  // await page.getByText("Example 1: Menu Element").click({modifiers:['Shift']})

  await page.waitForTimeout(4000);

  // await page.locator("#user-name").fill("standard_user")

  // await page.getByText("right click me").click({button:"right"})

  await page.getByText("Double-Click Me To See Alert").dblclick()




  
  await page.waitForTimeout(4000);


});
