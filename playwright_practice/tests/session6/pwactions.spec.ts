import {test, expect, Locator} from '@playwright/test'

const URL = 'https://testautomationpractice.blogspot.com/'
test.beforeEach('URL Test Runs Before Each', async ({page})=>{
    await page.goto(URL)
});

// Text Actions
test('Playwright Text Actions', async ({page})=> {
    const textbox:Locator= page.locator('#name')
    await expect(textbox).toBeVisible()
    await expect(textbox).toBeEnabled()
    const maxlenAttr: string|null =  await textbox.getAttribute('maxlength')
    expect(maxlenAttr).toBe('15')
    await textbox.fill('john doe')
    const inputValue: string|null = await textbox.inputValue()
    console.log('Name is',inputValue)
    expect(inputValue).toBe('john doe')
    await page.waitForTimeout(3000)
});

test('Playwright Radio buttons Action', async ({page})=>{
    const radiobtn:Locator = page.locator('#female')
    await expect(radiobtn).toBeVisible()
    await expect(radiobtn).toBeEnabled()
    expect(await radiobtn.isChecked()).toBeFalsy()
    await radiobtn.check()
    expect(await radiobtn.isChecked())
    page.waitForTimeout(3000)
});

test('Playwright Checkbox Action', async({page})=>{
    const chkbox:Locator = page.getByLabel('Sunday')
    await chkbox.check()
    await expect(chkbox).toBeChecked()

    const days:string[] = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
    const daysArray:Locator[] = days.map(i => page.getByLabel(i))
    expect(daysArray.length).toBe(7)
    for(const allchkbx of daysArray)
    {
        await allchkbx.check()
        await expect(allchkbx).toBeChecked()
    }

    for(const somechkbx of daysArray.slice(-3))
    {
        await somechkbx.uncheck()
        await expect(somechkbx).not.toBeChecked()
    }
    await page.waitForTimeout(3000)

    for(const togglechkbox of daysArray)
    {
        if(await togglechkbox.isChecked()){
            togglechkbox.uncheck()
            await expect(togglechkbox).not.toBeChecked()
        }
        else{
            togglechkbox.check()
            await expect(togglechkbox).toBeChecked()
        }
    }
    page.waitForTimeout(3000)
    for(const j of daysArray){
        await j.uncheck()
        await expect(j).not.toBeChecked()
    }
    page.waitForTimeout(2000)
    const index:number[] = [0,3,6]
    for(const i of index){
        await daysArray[i].check()
        expect(daysArray[i]).toBeChecked()
        page.waitForTimeout(3000)
        await daysArray[i].uncheck()
    }
    const weekday:string = 'Friday'
    for(const day of days)
    {
        if(day===weekday){
            const ch:Locator = page.getByLabel(day)
            await ch.check()
            await expect(ch).toBeChecked()
        }
    }


    await page.waitForTimeout(3000)
});