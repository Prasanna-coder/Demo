const { test } = require('@playwright/test');

test('Finding the locator', async({page})=>{

    await page.goto('https://thinking-tester-contact-list.herokuapp.com/')
    // await page.goto('https://www.marvel.com/comics')
    page.setDefaultTimeout(9000)
    await page.getByTestId('[data-testid="comic-issue_card-1"]').isVisible()
    await page.locator('id=email').fill('abcerty2345@gmail.com')
    page.setDefaultTimeout(9000)
    await page.locator('#password').fill('qwertyui234567')
    page.setDefaultTimeout(9000)
    await page.locator('text=Log In:').isVisible()
    page.setDefaultTimeout(5000)
    await page.locator('.welcome-message:nth-child(3) a').click()
    page.setDefaultTimeout(9000)

}); 