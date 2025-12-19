const { test, chromium } = require('@playwright/test');

// test('As Demo site', async()=>{
//     const browser = await chromium.launch({headless:false});
//     const bContext = await browser.newContext();
//     const page = await bContext.newPage();
    
//     await page.goto('https://www.saucedemo.com/')
//     await page.waitForTimeout(5000)
// });
test('As Normal mode', async()=>{
   
    const browser  = await chromium.launchPersistentContext('',{headless:false})
    // const page = await browser.newPage()

    const pages = browser.pages()
    const page = pages[0]

    await page.waitForTimeout(3000)

    await page.goto('https://www.saucedemo.com/')

    await page.waitForTimeout(5000)
});
test('locator chaining', async()=>{
   
    const browser  = await chromium.launch({headless:false})
    const page = await browser.newPage()

    await page.goto('https://thinking-tester-contact-list.herokuapp.com/')

    await page.locator('form >> #email').fill('abcd123@gmail.com')

    await page.locator('form').locator('#password').fill('qwertyui23456')

    await page.locator('form').getByRole('button',{name: 'Submit'}).click();

    await page.waitForTimeout(5000)
    
});