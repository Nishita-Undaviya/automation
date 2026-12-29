import {test, expect, Locator} from '@playwright/test'

test('Auto waiting and timeout', async ({page}) =>{
    test.setTimeout(5000) //Timeout only for this all test 
    // test.slow() //Slower the test than timeout added
    await page.goto('https://demowebshop.tricentis.com/')

    // Assertions - auto wait
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/', {timeout:3000}) //Assertion timeout only for this line of test
    await expect(page.locator('text="Welcome to our store"')).toBeVisible({timeout:2000}) //Assertion timeout only for this line of test

    // Action - auto wait
    await page.locator('#small-searchterms').fill('Laptop',{force:true, timeout:1000})
    await page.locator('.search-box-button').click({force:true})
})