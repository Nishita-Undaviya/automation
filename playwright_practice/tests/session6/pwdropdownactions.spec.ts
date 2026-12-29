import {test, Locator, expect} from '@playwright/test'

const URL = 'https://testautomationpractice.blogspot.com/'
test.beforeEach('URL Test Runs Before Each', async ({page})=>{
    await page.goto(URL)
});

test('Dropdown Action', async ({page}) => {
    await page.locator('#country').selectOption('India')
    await page.waitForTimeout(2000)
    await page.locator('#country').selectOption({value:'uk'})
    await page.waitForTimeout(2000)
    await page.locator('#country').selectOption({label:'Germany'})
    await page.waitForTimeout(2000)
    await page.locator('#country').selectOption({index:5})
    await page.waitForTimeout(2000)

    const dropdownOptions:Locator = page.locator('#country>option')
    await expect(dropdownOptions).toHaveCount(10)

    const options:string[] = (await dropdownOptions.allTextContents()).map(dwtext => dwtext.trim())
    console.log(options)
    expect(options).toContain('Japan')
    for(const op of options){
        console.log(op)
    }
})