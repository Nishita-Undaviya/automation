/*
Types of Annotation
- only, skip, fail, fixme, slow 
*/
import {test,expect} from '@playwright/test'

test.skip('test1', async({page})=>{
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google')
})

test('test2', async({page})=>{
    await page.goto('https://playwright.dev/')
    await expect(page).toHaveURL('https://playwright.dev/')
})

// skip test based on condition
test('test3', async({page, browserName})=>{
    test.skip(browserName==='chromium', 'this test is skip if browser is chromium')
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google')
})

test.fail('test4', async ({page})=>{
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google')
})

test.fixme('test5', async ({page})=>{
    await page.goto('https://www.google.com/')
})

test('test6', async ({page})=>{
    test.slow()
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google')
})