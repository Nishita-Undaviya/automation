//Pre-Requisite: npm install xlsx
import {test,expect} from '@playwright/test'
import * as fs from 'fs';
import * as XLSX from 'xlsx'

const xslxfile = 'tests/session15/testdata/data.xlsx'
const workbook = XLSX.readFile(xslxfile)
const sheetName = workbook.SheetNames[0]
const worksheet = workbook.Sheets[sheetName]
// convert XLSX file to JSON
const login_data:any = XLSX.utils.sheet_to_json(worksheet,{skipHidden:true, defval: '',})

test.describe('Data Driven test with XLSX file group', () => {
    for (const {email, passw, valid} of login_data) {
        test(`Data Driven test with XLSX file for ${email}`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/login')
            await page.locator('#Email').fill(email)
            await page.locator('#Password').fill(passw)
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