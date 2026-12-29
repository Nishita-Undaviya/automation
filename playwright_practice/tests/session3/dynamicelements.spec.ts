
import{test,Locator,expect} from '@playwright/test'

// Using HTML Xpath
test('Dynamic Elements using html Xpath', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    for(let i=0; i<=5; i++){
        let dynamicbtn:Locator = page.locator("//button[text()='STOP' or text()= 'START']")
        // let dynamicbtn:Locator = page.locator("//button[@name='stop' or @name= 'start']")
        // let dynamicbtn:Locator = page.locator("//button[contains(@name='st')]")
        // let dynamicbtn:Locator = page.locator("//button[starts-with(@name='st')]")
        await dynamicbtn.click()
        await page.waitForTimeout(2000);
    }
});

// Using CSS
test('Dynamic Elements using CSS', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    for(let i=0; i<=5; i++){
        let dynamicbtncss:Locator = page.locator('button[name="start"], button[name="stop"]')
        await dynamicbtncss.click()
        await page.waitForTimeout(2000);
    }
});

// Using Playwright Methods
test('Dynamic Elements using Playwright Methods', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    for(let i=0; i<=5; i++){
        let dynamicbtncss:Locator = page.getByRole('button',{name:/START|STOP/})
        await dynamicbtncss.click()
        await page.waitForTimeout(2000);
    }
});