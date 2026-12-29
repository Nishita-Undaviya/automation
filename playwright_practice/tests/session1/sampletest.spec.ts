import {test,expect} from '@playwright/test';

// Fixture: It's kind of global variable. it is used in while project(like page, bowser)
test('verify page title',async ({page})=>{
    await page.goto('https://automationpractice.techwithjatin.com/')
    let title:string = await page.title();
    console.log('Title: ',await page.title());
    // console.log('Title: ',title);
    await expect(page).toHaveTitle('Automation Practice');
})