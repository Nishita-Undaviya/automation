import {test,expect,Locator,firefox} from '@playwright/test'


test('Browser tabs', async ()=>{
    const browser = await firefox.launch()
    const context = await browser.newContext()
    const page =  await context.newPage()
    await page.goto('https://testautomationpractice.blogspot.com/')
    const [anotherpage] = await Promise.all([context.waitForEvent("page"), page.locator('button:has-text("New Tab")').click()])

    // Method 1
    const pages = context.pages()
    console.log('No of pages',pages.length)
    console.log('\nM1 Title of Main Page:', await pages[0].title())
    console.log('M1 Title of Child Page:', await pages[1].title())
    
    // Method 2
    console.log('\nM2 Title of Main Page:', await page.title())
    console.log('M2 Title of Child Page:', await anotherpage.title())
})