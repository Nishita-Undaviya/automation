//Pre-Requisite: npm install csv-parse

import {test,expect} from '@playwright/test'
import * as fs from 'fs';
import {parse} from 'csv-parse/sync'

const csvfile = 'tests/session15/testdata/data.csv'
const fileData = fs.readFileSync(csvfile,'utf-8')
const login_data:any = parse(fileData, {columns:true, skip_empty_lines:true})

test.describe('Data Driven test with CSV file group', () => {
    for (const data of login_data) {
        test(`Data Driven test with CSV file for ${data.email}`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/login')
            await page.locator('#Email').fill(data.email)
            await page.locator('#Password').fill(data.passw)
            await page.locator('.login-button').click()

            if (data.valid.toLowerCase() === 'valid') {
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