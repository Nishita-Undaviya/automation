import { test, expect } from '@playwright/test'

const searchItems: string[] = ['laptop', 'computer', 'smartphone', 'gift card']
for (const item of searchItems) {
    test.skip(`search test for ${item}`, async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/')
        await page.locator('#small-searchterms').fill(item)
        await page.locator('input[value="Search"]').click()
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true })
    })
}

searchItems.forEach(item => {
    test.skip(`search test foreach ${item}`, async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/')
        await page.locator('#small-searchterms').fill(item)
        await page.locator('input[value="Search"]').click()
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true })
    })
});

test.describe('search group', async () => {
    searchItems.forEach(item => {
        test(`group of search test foreach ${item}`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/')
            await page.locator('#small-searchterms').fill(item)
            await page.locator('input[value="Search"]').click()
            await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true })
        })
    });
})