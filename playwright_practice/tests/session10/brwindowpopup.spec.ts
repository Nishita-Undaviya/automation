import {test,expect,Locator} from '@playwright/test'

test('Browser window popups', async ({browser})=>{
    const context = await browser.newContext()
    const page =  await context.newPage()
    await page.goto('https://testautomationpractice.blogspot.com/')
    await Promise.all([page.waitForEvent('popup'), page.locator('#PopUp').click(),page.waitForTimeout(5000)])

    const allpages = context.pages()
    console.log('All pages:',allpages.length)

    console.log('Main page url',allpages[0].url())
    console.log('1st page url',allpages[1].url())
    console.log('1st page url',allpages[2].url())

    for(const p of allpages){
        const title = await p.title()
        if(title.includes('Playwright')){
            await p.locator('.getStarted_Sjon').click()
            await page.waitForTimeout(5000)
            await p.close()
        }
    }
    await page.waitForTimeout(3000)
})