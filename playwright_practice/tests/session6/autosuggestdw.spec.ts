import {test, Locator, expect} from '@playwright/test'

test('Auto Suggest Dropdown Values Action', async ({page}) => {
    await page.goto('https://www.flipkart.com/')

    await page.locator("div>div>span[role='button']").click()
    await page.waitForTimeout(1000)
    await page.locator('a[aria-label="Login"]').hover()
    await page.locator('body').hover(); 
    await page.waitForTimeout(2000)

    await page.locator("form[class*='header-form-search']>div>div>input[name='q']").fill('ac')
    await page.waitForTimeout(3000)
    const options:Locator = page.locator('ul>li>div>a')
    const opcount:number = await options.count()
    console.log('Auto suggest dropdown option count:', opcount)
    
    console.log('Auto suggestion dropdown values:')
    for(let i=0; i<opcount; i++){
        console.log(await options.nth(i).innerText())
        // console.log(await options.nth(i).textContent())
        const oplabel:string = await options.nth(i).innerText()
        if(oplabel == 'acer laptop'){
            await options.nth(i).click()
            break;
        }
    }

    await page.waitForTimeout(3000)
})