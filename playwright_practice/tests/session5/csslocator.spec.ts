import {test, expect, Locator} from '@playwright/test'

test('css locator', async ({page}) =>{
    await page.goto('https://demowebshop.tricentis.com/')

    const tagAndId:Locator = page.locator('input#small-searchterms')
    await tagAndId.fill('computer')
    await page.waitForTimeout(2000)
    await expect(tagAndId).toBeVisible()

    const tagAndClass:Locator = page.locator('input.search-box-text')
    await tagAndClass.fill('laptop')
    await page.waitForTimeout(2000)
    await expect(tagAndClass).toBeVisible()

    const tagAndAttribute:Locator = page.locator('input[name="q"]')
    await tagAndAttribute.fill('gift card')
    await page.waitForTimeout(2000)
    await expect(tagAndAttribute).toBeVisible()

    const classAndAttribute = page.locator("input.search-box-text[value='Search store']")
    await classAndAttribute.fill('Simple Computer')
    await page.waitForTimeout(2000)
    await expect(classAndAttribute).toBeVisible()
})