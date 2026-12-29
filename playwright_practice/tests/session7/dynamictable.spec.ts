import {test, expect, Locator} from '@playwright/test'

test('Dynamic Tables', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const table:Locator = page.locator('#taskTable')
    await expect(table).toBeVisible()

    const rows:Locator[] = await table.locator('tbody>tr').all()
    console.log('No. of rows:', rows.length)
    expect(rows).toHaveLength(4)

    await page.waitForTimeout(3000)

    const header:string[] = await table.locator('thead>tr>th').allTextContents()
    const index:number = header.indexOf("CPU (%)")
    const memorycolindex:number = header.indexOf("Memory (MB)")
    expect(index).toBeGreaterThan(-1)
    expect(memorycolindex).toBeGreaterThan(-1)


    let cpu = ''
    let memeory = ''
    for(let r of  rows){
        let browser:string = await r.locator('td').nth(0).innerText()
        if(browser == 'Chrome'){
            cpu = await r.locator('td').nth(index).innerText()
            console.log('\nCPU Load of',browser,'is',cpu)
            // break;
        }
        if(browser == 'Firefox'){
            memeory = await r.locator('td').nth(memorycolindex).innerText()
            console.log('\nMemory Size of',browser,'is',memeory)
            // break;
        }
    }
    const cputext:string = await page.locator('.chrome-cpu').innerText()
    const memorytext:string = await page.locator('.firefox-memory').innerText()
    if(cputext.includes(cpu)){
        console.log('CPU load of Chrome is matched')
    }
    else{
        console.log('CPU load of Chrome is not matched')
    }

    if(memorytext.includes(memeory)){
        console.log('Memory Size of Firefox is matched')
    }
    else{
        console.log('Memory Size of Firefox is not matched')
    }
    expect(cputext).toContain(cpu)
    expect(memorytext).toContain(memeory)

    await page.waitForTimeout(2000)

})