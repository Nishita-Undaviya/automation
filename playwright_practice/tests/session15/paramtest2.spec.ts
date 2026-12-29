import { test, expect } from '@playwright/test'

const login_data: string[][] = [['vemile3171@linuzer.com', 'vemile3171', 'valid'], ['invalid@invalid.com', 'invaliduser', 'invalid'], ['abc@invalid.com', 'abcuser', 'invalid'], [' ', ' ', 'invalid']]

for (const [email, pass, valid] of login_data) {

    test.describe('login group', async () => {
        test(`login data driven test for ${email}`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/login')
            await page.locator('#Email').fill(email)
            await page.locator('#Password').fill(pass)
            await page.locator('.login-button').click()

            if (valid.toLowerCase() === 'valid') {
                const logout = page.locator('a[href="/logout"]')
                await expect(logout).toBeVisible({ timeout: 5000 })
            }
            else {
                const errmsg = page.locator('.validation-summary-errors span')
                await expect(errmsg).toBeVisible({ timeout: 5000 })
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login')
            }
        })

    })
}