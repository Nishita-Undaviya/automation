import {test, Locator, expect} from '@playwright/test'

test('Auto Suggest Dropdown Values Action', async ({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',{ waitUntil: 'domcontentloaded' })

    await page.locator('input[name="username"]').fill('Admin')
    await page.locator('input[name="password"]').fill('admin123')
    await page.locator('.orangehrm-login-button').click()

    await page.locator("//span[text()='PIM']").click()

    await page.locator("//label[contains(.,'Job Title')]/parent::div/following-sibling::div//i").click()
    await page.waitForTimeout(3000)

    const options:Locator = page.locator('div[role="listbox"] span')
    const opcnt:number = await options.count()
    console.log('Number of options in dropdown:',opcnt)
    const dwlabel:string[] = await options.allTextContents()

    for(const [i, op] of dwlabel.entries()){
        if(op.trim()=='Chief Executive Officer'){
            await options.nth(i).click()
            break;
        }
    }
    
    await page.waitForTimeout(3000)
})