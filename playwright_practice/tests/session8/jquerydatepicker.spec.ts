import {test,expect,Locator, Page} from '@playwright/test'

test('jQuery Datepicker', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const datepicker:Locator = page.locator('#datepicker')
    await expect(datepicker).toBeVisible()
    await datepicker.fill('12/07/2026')
    await page.waitForTimeout(2000)
    await datepicker.clear()
    await page.waitForTimeout(1000)

    await datepicker.click()
    const date = '11'
    const month = 'December'
    const year = '2027'

    selectDate(year,month,date,page,true)
    
    const expectdate = '12/11/2027'
    await expect(datepicker).toHaveValue(expectdate)
    await page.waitForTimeout(3000)
})

async function selectDate(year:string, month:string, date:string, page:Page, isfuture:boolean){
    while(true){
        const currentMonth = (await page.locator('.ui-datepicker-month').textContent())?.trim()
        const currentYear = (await page.locator('.ui-datepicker-year').textContent())?.trim()
        if(currentMonth === month && currentYear === year){
            break;
        }
        
        if(isfuture){
            await page.locator('.ui-datepicker-next').click()
        }
        else{
            await page.locator('.ui-datepicker-prev').click()
        }
    }

    const alldate = await page.locator('.ui-datepicker-calendar td').all()
    for(let dt of alldate){
        const datetext = await dt.innerText()
        if(datetext === date){
            dt.click()
            break;
        }
    }
}