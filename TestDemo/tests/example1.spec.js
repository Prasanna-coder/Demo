const { test, expect } = require('@playwright/test');

test('Home Page', async({page})=>{
    await page.goto('https://www.marvel.com/comics');
    page.setDefaultTimeout(9000)
    // const pageUrl = page.url();
    // console.log("This is URl", pageUrl)
    // await expect(page).toHaveTitle('ABC Network - ABC.com')
    // await page.locator('[class=Searchlist__button]').click()

    // await new Promise (()=>{})
    // await page.locator('text=Log In:').isVisible() // text
    
    // await page.locator('//*[@id="signup"]').click() // xpath
    
    // await page.locator('.welcome-message:nth-child(3) a').click() // class

    await page.getByTestId('[data-testid="comic-issue_card-0"]').isVisible();
    page.setDefaultTimeout(7000)
});