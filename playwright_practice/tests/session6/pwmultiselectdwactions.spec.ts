import {test, Locator, expect} from '@playwright/test'

const URL = 'https://testautomationpractice.blogspot.com/'
test.beforeEach('URL Test Runs Before Each', async ({page})=>{
    await page.goto(URL)
});

test('Multi Select Dropdown Action', async ({page}) => {
    await page.locator('#colors').selectOption(['Blue','White']) //select by text
    await page.waitForTimeout(3000)
    await page.locator('#colors').selectOption([{value:'red'}, {value:'green'}]) //by value
    await page.waitForTimeout(3000)
    await page.locator('#colors').selectOption(['yellow','blue']) //by value
    await page.waitForTimeout(3000)
    await page.locator('#colors').selectOption([{label:'Green'}, {label: 'Red'}])
    await page.waitForTimeout(3000)
    await page.locator('#colors').selectOption([{index:1}, {index:3}])
    await page.waitForTimeout(3000)

    const dwoptions:Locator = page.locator('#colors>option')
    expect(dwoptions).toHaveCount(7)

    const options:string[] = (await dwoptions.allTextContents()).map(dwtext => dwtext.trim())
    console.log(options)
    expect(options).toContain('Green')

    for(const op of options){
        console.log(op)
    }
})