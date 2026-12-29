import {test,expect, Locator} from '@playwright/test'

test('Screenshot', async ({page}) =>{
    await page.goto('https://demowebshop.tricentis.com/')
    const timestamp = Date.now()
    await page.screenshot({path:'screenshots/page'+timestamp+'.png'})
    await page.screenshot({path:'screenshots/fullpage'+timestamp+'.png',fullPage:true})
    const logo:Locator = page.locator("img[alt='Tricentis Demo Web Shop']")
    await logo.screenshot({path:'screenshots/specificElement'+timestamp+'.png'})
    await page.locator('.product-grid.home-page-product-grid').screenshot({path:'screenshots/specificSection'+timestamp+'.png'})
})

test('Screenshot from global configuration', async ({page}) =>{
    await page.goto('https://www.demoblaze.com/');
    await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').click();
    await page.locator('#loginpassword').fill('test@123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol2');
})