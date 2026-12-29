/*
====== To Run Tagged Tests ======
npx playwright test tagging.spec.ts --grep '@sanity'
npx playwright test tagging.spec.ts --grep '@regression'
npx playwright test tagging.spec.ts --grep '(?=.*@sanity)(?=.*@regression)'
npx playwright test tagging.spec.ts --grep '@sanity | @regression'
npx playwright test tagging.spec.ts --grep-invert '@sanity' // All tests run other than sanity
npx playwright test tagging.spec.ts --grep-invert '@regression' --grep '@sanity' // Run sanity and regression invert

*/
import {test,expect} from '@playwright/test'

// test('@sanity @regression test1',async ({page})=>{
//     await page.goto('https://www.google.com/')
//     await expect(page).toHaveTitle('Google')
// })

test('test1',{tag:'@sanity'},async ({page})=>{
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google')
})

test('test2',{tag:'@regression'},async ({page})=>{
    await page.goto('https://www.google.com/')
    await page.locator('text="Store"').click()
    await expect(page).toHaveTitle('Google Store for Google Made Devices & Accessories')
})

test('test3',{tag:['@regression','@sanity']},async ({page})=>{
    await page.goto('https://www.google.com/')
    await page.locator('text="Store"').click()
    await expect(page.locator('text="Popular on the Google Store."')).toHaveText('Popular on the Google Store.')
})