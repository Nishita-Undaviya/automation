// page.getByRole() to locate by explicit and implicit accessibility attributes.
// page.getByText() to locate by text content.
// page.getByLabel() to locate a form control by associated label's text.
// page.getByPlaceholder() to locate an input by placeholder.
// page.getByAltText() to locate an element, usually image, by its text alternative.
// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

import {test, expect, Locator} from "@playwright/test";

test('Locators', async ({page})=>{
    await page.goto('https://automationexercise.com/');
    const logoAltTxt:Locator = page.getByAltText("Website for automation practice");
    await expect(logoAltTxt).toBeVisible();

    // const text:Locator = page.getByText('Features Items') //full text
    // const text:Locator = page.getByText('Features It') //sub text
    const text:Locator = page.getByText(/features\s+iT/i) //Reg expression
    await expect(text).toBeVisible()

    await page.getByRole('link', {name:' Signup / Login'}).click();
    await expect(page.getByRole('heading',{name:'New User Signup!'})).toBeVisible()

    await page.getByPlaceholder('Name').fill('Tester');
    // await page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address').fill('tester@test.com');

    await page.getByRole('link', {name:'Home'}).click();
    await expect(page.getByTitle('API Testing Tools')).toHaveText('API Testing Tools')

    await page.goto('https://playwright.dev/docs/locators')
    await page.getByLabel('Password').fill('Test@123')
    await page.getByTestId('directions').click()
})