import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals'

import LoginPage from '../pageobjects/login.page.js';
import SecurePage from '../pageobjects/secure.page.js';

const pages = {
    login: LoginPage
}

Given(/^I am on the (\w+) page$/, async (page) => {
    await pages[page].open()
});

When(/^I login with (\w+) and (.+)$/, async (username, password) => {
    await LoginPage.login(username, password)
});

Then(/^I should see a flash message saying (.*)$/, async (message) => {
    await expect(SecurePage.flashAlert).toBeExisting();
    await expect(SecurePage.flashAlert).toHaveText(expect.stringContaining(message));
});

When(/^I store the value of "(.*)" as "(.*)"$/, async(selector, mapKey)=>{
    let element= await $('//h2[text()="Login Page"]').getText();
    console.log(element, ' Is the text ');
    
    global.map.set(mapKey,element)

    console.log(global.map.get(mapKey), ' Is the map value');

})

Then(/^I see the map value of "(.*)" as "(.*)"$/,async(mapKey,text)=>{

    let mapText = await global.map.get(mapKey)
    console.log("The mapkey value is ",mapText);
    console.log('The text is ', text);
    expect(mapText).toContain(text)
    
    
});