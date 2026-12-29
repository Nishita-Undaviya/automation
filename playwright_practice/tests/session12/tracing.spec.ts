import {test,expect, Locator} from '@playwright/test'

/*- Using global config in playwright.config.ts
- by using command line npx playwright test tracing.spec.ts --trace on
- By using code
    context.tracing.start({screenshots:true, snapshots:true});
    context.tracing.stop({path:'trace_test.zip'})

    ===== Open/view Custom Trace file by =====
    - npx playwright show-trace trace_test.zip command
    - manually open html file in zip file
    - upload zip file in trace.playwright.dev
 */


test('Tracing', async ({page,context}) =>{
    context.tracing.start({screenshots:true, snapshots:true});
    await page.goto('https://www.demoblaze.com/');
    await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').click();
    await page.locator('#loginpassword').fill('test@123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');
    context.tracing.stop({path:'trace_test.zip'})
})