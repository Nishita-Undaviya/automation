import {test,expect} from '@playwright/test';

// Fixture: It's kind of global variable. it is used in while project(like page, bowser)
test('verify page url',async ({page})=>{
    await page.goto('https://automationpractice.techwithjatin.com/')
    let Url:string = await page.url();
    console.log('URL: ',Url);
    await expect(page).toHaveURL(/automationpractice/);
    // await expect(page).toHaveURL('https://automationpractice.techwithjatin.com/');
})