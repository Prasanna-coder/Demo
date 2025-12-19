const { test, chromium, firefox, webkit } = require('@playwright/test');

test('logIn Page', async()=>{

    const browser = await firefox.launch({headless:false})
    const browserContext1 = await browser.newContext();
    const page = await browserContext1.newPage();
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    page.setDefaultTimeout(5000)
    await page.locator('#login-button').click()

    const browserContext2 = await browser.newContext();
    const page1 = await browserContext2.newPage();
    await page1.goto('https://www.saucedemo.com/')
    await page1.locator('#user-name').fill('performance_glitch_user')
    await page1.locator('#password').fill('secret_sauce')
    page.setDefaultTimeout(5000)
    page1.locator('#login-button').click()

})