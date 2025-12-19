const { test, expect } = require('@playwright/test');
const path = require('path')

test.use({
    actionTimeout: 12000
})

test('using built-in methods', async({page})=>{

    await page.goto('https://thinking-tester-contact-list.herokuapp.com/')

    await page.getByRole('heading',{name: 'Contact List App'}).isVisible()
    await page.getByRole('button',{name: 'Submit'}).click()
    await page.waitForTimeout(3000)
    
});
test('Drag and drop', async({page})=>{

    await page.goto('https://jqueryui.com/resources/demos/droppable/default.html')

    await page.waitForTimeout(3000)
   await page.locator('.ui-draggable').dragTo(page.locator('.ui-droppable'))
    await page.waitForTimeout(4000)
    
});
test('single file', async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/upload')

    await page.waitForTimeout(3000)

    await page.locator('#file-upload').setInputFiles(['/Users/prasanna/Desktop/Exam.png'])
   
    await page.waitForTimeout(4000)

    await page.locator('#file-upload').setInputFiles([])
    await page.waitForTimeout(4000)
    
});
test('Multiple file', async({page})=>{

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
   
    await page.waitForTimeout(4000)

    await page.locator('#filesToUpload').setInputFiles([
        path.join('/Users/prasanna/Desktop/Screenshot1.png'),
        path.join('/Users/prasanna/Desktop/Exam.png')
    ])
    await page.waitForTimeout(4000)
    
});
test('Auto waits', async({page})=>{

    await page.goto('https://www.saucedemo.com/')

    // await page.setDefaultTimeout(15000)

    await page.locator('text=login-button').click()
   

   
    await page.waitForTimeout(4000)
    
});