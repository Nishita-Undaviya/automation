import { test, expect } from '@playwright/test'
import * as fs from 'fs';

const jsonfile = 'tests/session15/testdata/data.json'
const login_data: any = JSON.parse(fs.readFileSync(jsonfile,'utf-8'))

test.describe('Data Driven test with Json file group', () => {

    for (const {email, pass, valid} of login_data) {

        test(`Data Driven test with Json file for ${email}`, async ({ page }) => {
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
    }
})
