import {test,expect,Locator,firefox} from '@playwright/test'

test('Browser auth popup method1', async ()=>{
    const browser = await firefox.launch()
    const context = await browser.newContext()
    const page =  await context.newPage()
    await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth')
    page.waitForLoadState()
    const text:string = await page.locator('.example>p').innerText()
    console.log(text)
    expect(text).toContain('Congratulations')
    await page.waitForTimeout(3000)
})

test('Browser auth popup method2', async ()=>{
    const browser = await firefox.launch()
    const context = await browser.newContext({httpCredentials:{username:'admin', password:'admin'}})
    const page =  await context.newPage()
    await page.goto('https://the-internet.herokuapp.com/basic_auth')
    page.waitForLoadState()
    const text:string = await page.locator('.example>p').innerText()
    console.log(text)
    expect(text).toContain('Congratulations')
    await page.waitForTimeout(3000)
})