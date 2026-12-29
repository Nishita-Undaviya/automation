import {test,expect} from '@playwright/test'

const URL = 'https://demowebshop.tricentis.com/'
test.beforeEach('URL', async({page})=>{
    await page.goto(URL)
})

test('Logo', async({page})=>{
    await expect(page.locator('img[alt="Tricentis Demo Web Shop"]')).toBeVisible()
})

test('Title', async({page})=>{
    expect(await page.title()).toContain('Demo Web Shop')
})

test('Search', async({page})=>{
    await page.locator('#small-searchterms').fill('laptop')
    await page.locator('input[value="Search"]').click()
    await expect.soft(page.locator('h2 a').nth(0)).toContainText('laptop', {ignoreCase:true})
})