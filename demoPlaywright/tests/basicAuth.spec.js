const { test, expect, chromium } = require('@playwright/test');

test('Login Page', async () => {
  const browser = await chromium.launch()
  const context1 = await browser.newContext();
  const page = await context1.newPage();
  await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth');
});

test('Pop up Authentication', async () => {
    const browser1 = await chromium.launch()
    const context2 = await browser1.newContext();
    const page1 = await context2.newPage();
    
    const uname = "admin"; const pass = "admin"
    const authKey = 'Basic ' + btoa(uname, ':', pass);
    await page1.setExtraHTTPHeaders({Authentication:authKey})

    await page1.goto('https://the-internet.herokuapp.com/basic_auth');
  });

test('Pop up AuthData', async () => {
    const browser3 = await chromium.launch()
    const context3 = await browser3.newContext();
    const page2 = await context3.newPage();
    
    const u_name = "admin"; const pwd = "admin";

    await page2.setExtraHTTPHeaders({Authentication:createAuthData(u_name,pwd)})

    await page2.goto('https://the-internet.herokuapp.com/basic_auth');
});
function createAuthData(u_name,pwd){
    return 'Basic ' + btoa(u_name, ':', pwd);
}