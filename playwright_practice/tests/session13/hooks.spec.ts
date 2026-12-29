import { test, expect, Page, Locator, Browser, chromium } from '@playwright/test'

let browser: Browser;
let page: Page;
test.beforeAll('Load Page', async () => {
    browser = await chromium.launch()
    const context = await browser.newContext()
    page = await context.newPage()
    await page.goto('https://www.demoblaze.com/')
})

test.afterAll('Close Page', async () => {
    await browser?.close()
})

test.beforeEach('Login', async () => {
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.waitForTimeout(2000)
})

test.afterEach('Logout', async () => {
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await page.getByRole('link', { name: 'Log out' }).click();
})

test.describe('Product', async () => {
    test('Total Products', async () => {
        const products: Locator = page.locator('#tbodyid .hrefch')
        const prcount = await products.count()
        console.log('Total No. of products:', prcount)
        await expect(products).toHaveCount(9)
    })

    test('Add to Cart Products and verify it in cart', async () => {
        await page.locator('text="Sony vaio i5"').click()
        page.once('dialog', async (dialog) => {
            expect(dialog.message()).toContain('Product added')
            await dialog.accept()
        })
        await page.locator('a.btn.btn-success.btn-lg').click()
        await page.waitForTimeout(3000)
        await expect(page.locator('#cartur')).toBeVisible();
        await page.locator('#cartur').click();
        const row = page.locator('tbody#tbodyid tr.success').filter({ hasText: 'Sony vaio i5' });
        await expect(row.first()).toBeVisible({ timeout: 5000 });
        await row.first().getByRole('link', { name: 'Delete' }).click();
        await expect(row).toHaveCount(0);
        await page.waitForTimeout(2000)
        await page.locator('#nava').click();
    })
})