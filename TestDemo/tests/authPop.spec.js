const { test, chromium } = require('@playwright/test');

test('login Page', async()=>{

    const browser = await chromium.launch({headless:false});
    const bContext = await browser.newContext();
    const page = await bContext.newPage();
    const uname = "admin"; const pwd = "admin";
    page.setExtraHTTPHeaders({Authentication:createAuth(uname,pwd)})
    await page.goto('https://the-internet.herokuapp.com/');
    page.setDefaultTimeout(3000)

})
function createAuth(uname,pwd){
    return 'Basic ' + btoa(uname,':',pwd)
}