import {test, expect} from '@playwright/test'

test('Asertion', async ({page}) =>{
    await page.goto('https://demowebshop.tricentis.com/')

    //Auto-Retrying assertion(automatically retry untill pass or timeout)
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/')

    //Auto Retry - wait foe the element to be visible and have the text
    await expect(page.locator('text=Welcome to our store')).toBeVisible();
    await expect(page.locator('.home-page-product-grid>.title>strong')).toHaveText('Featured products')

    //Non-Retrying assertion (execute immidiatly, no retries)
    const title = await page.title()
    expect(title.includes('Demo Web Shop')).toBeTruthy() //non auto - retry

    const wlcmtext = await page.locator('text=Welcome to our store').textContent()
    expect(wlcmtext).toContain('Welcome') //non auto - retry

    //Negating matcher
    await expect(page.locator('text=Welcome to our store')).not.toBeVisible() //auto - retry
    expect(wlcmtext).not.toContain('Welcome') //non auto - retry

    await page.waitForTimeout(5000)
})