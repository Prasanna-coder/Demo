const { test, expect } = require('@playwright/test');
const path = require('path');

test('Finding the locator using methods', async({page})=>{

    await page.goto('https://thinking-tester-contact-list.herokuapp.com/')

    await page.waitForTimeout(3000)
    await expect(page.getByRole('heading',{name:'Contact List App'})).toBeVisible();

    await page.waitForTimeout(3000)

});

test('Drag and drop elements', async({page})=>{

    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html')

    await page.waitForTimeout(3000)

    await page.locator('.ui-draggable').dragTo(page.locator('.ui-droppable'));
    
    await page.waitForTimeout(3000)

});

test('Single Files uploading', async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/upload')

    await page.waitForTimeout(3000)

    await page.locator('#file-upload').setInputFiles(['/Users/prasanna/Desktop/Screenshot1.png'])
    
    await page.waitForTimeout(3000)

});
test('Multiple Files uploading', async({page})=>{

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')

    await page.waitForTimeout(3000)

    await page.locator('#filesToUpload').setInputFiles([
        path.join('/Users/prasanna/Desktop/Exam.png'),
        path.join('/Users/prasanna/Desktop/Screenshot1.png')])
    
    await page.waitForTimeout(5000)

    await page.locator('#filesToUpload').setInputFiles([])
    await page.waitForTimeout(5000)

});

test('Auto Wait timing', async({page})=>{

    await page.goto('https://www.saucedemo.com/')

    // page.setDefaultTimeout(15000)

    await page.locator('text=login-button').click()

    // await page.locator('text=login-button').check({timeout: 12000})

    await page.waitForTimeout(5000)

});