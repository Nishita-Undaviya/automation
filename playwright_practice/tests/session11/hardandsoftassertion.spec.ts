import {test, expect, Locator} from '@playwright/test'

test('Hard and Soft Asertion', async ({page}) =>{
    await page.goto('https://demowebshop.tricentis.com/')

    // hard assertion - if any of this assertion failed then next all assertion or test is not run
    // await expect(page).toHaveTitle('Demo Web Shop2') //faild
    // await expect(page).toHaveURL('https://demowebshop.tricentis.com/')
    // const logo:Locator = page.locator('img[alt="Tricentis Demo Web Shop"]');
    // await expect(logo).toBeVisible()

    // soft assertion - if any of this assertion failed then next all assertion or test is run
    await expect.soft(page).toHaveTitle('Demo Web Shop2') //failed
    await expect.soft(page).toHaveURL('https://demowebshop.tricentis.com/')
    const logo:Locator = page.locator('img[alt="Tricentis Demo Web Shop"]');
    await expect.soft(logo).toBeVisible()
})