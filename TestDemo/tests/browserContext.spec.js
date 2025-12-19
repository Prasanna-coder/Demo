const { test, chromium } = require('@playwright/test');

// test('login Page', async()=>{

//     const browser = await firefox.launch();
//     const bContext = await browser.newContext();
    // const page = await bContext.newPage();
//     await page.goto('https://www.saucedemo.com/')
//     await page.locator('#user-name').fill('standard_user')
//     await page.locator('#password').fill('secret_sauce');
//     await page.locator('#login-button').click();
    
//     const bContext1 = await browser.newContext();
//     const page1 = await bContext.newPage();
//     await page1.goto('https://www.saucedemo.com/')
//     await page1.locator('#user-name').fill('performance_glitch_user')
//     await page1.locator('#password').fill('secret_sauce');
//     await page1.locator('#login-button').click();

// })

test('Normal window', async()=>{

    const browser = await chromium.launchPersistentContext('',{headless:false})
    // const page = await browser.newPage()

    const pages = browser.pages()
    const page = pages[0]

    await page.goto('https://www.saucedemo.com/')
    await page.waitForTimeout(5000)
});

test('Chaining locators', async()=>{

    const browser = await chromium.launch({headless:false})
    const page = await browser.newPage()

    await page.goto('https://thinking-tester-contact-list.herokuapp.com/')

    await page.locator('form >> #email').fill('abcd1234@gmail.com')

    await page.locator('form').locator('#password').fill('zxcb1235')

    await page.locator('form').getByRole('button',{value:'Submit'}).click()

    await page.waitForTimeout(5000)
});