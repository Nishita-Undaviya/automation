import {test, Locator, expect} from '@playwright/test'

const URL = 'https://testautomationpractice.blogspot.com/'
test.beforeEach('URL Test Runs Before Each', async ({page})=>{
    await page.goto(URL)
});

test('Sorted Dropdown Action', async ({page}) => {
    const dwoptions:Locator = page.locator('#colors>option')
    console.log(await dwoptions.allTextContents())
    const options:string[] = (await dwoptions.allTextContents()).map(text=>text.trim())
    console.log(options)
    const originalDw:string[] = [...options]
    const sortDw:string[] = [...options].sort()
    console.log('Original Dropdown',originalDw)
    console.log('Sorted Dropdown',sortDw)
    expect(originalDw).not.toEqual(sortDw)
});