import {test, expect, Locator} from '@playwright/test'

const URL = 'https://datatables.net/examples/core/basic_init/zero_configuration.html'
test.beforeEach('URL Test Runs Before Each', async ({page})=>{
    await page.goto(URL,{waitUntil: 'domcontentloaded'})
});

test('Pagination Tables .. Read data', async ({page}) => {
    let rows = true
    while(rows){
        const row = page.locator('#example>tbody>tr')
        await expect(row.first()).toBeVisible()

        const rowtexts:string[] = await row.allInnerTexts()
        for(const t of rowtexts){
            console.log(t)
            // console.log('total rows')
        }
        await page.waitForTimeout(3000)
        const nextbtn:Locator = page.locator('button.next[data-dt-idx="next"]')
        const attr:string|null = await nextbtn.getAttribute('class')
        if(attr?.includes('disable')){
            rows = false
        }
        else{
            await nextbtn.click()
        }
    }
});

test('Pagination Tables .. Filter data', async ({page}) => {
    const dropdown:Locator = page.locator('#dt-length-0')
    await dropdown.selectOption({label:'25'})

    const row = page.locator('#example>tbody>tr')
    await expect(row.first()).toBeVisible()
    console.log(await row.count())
    await expect(row).toHaveCount(25)
    await page.waitForTimeout(3000)

});

test.only('Pagination Tables .. Search data', async ({page}) => {
    const search:Locator = page.locator('#dt-search-0')
    await search.fill('Software Engineer')
    const row = page.locator('#example>tbody>tr')
    await expect(row.first()).toBeVisible()
    const text:string[] = await row.allInnerTexts()
    if(await row.count() >= 1){
        let match = true
        for(const t of text){
            if(t.includes('Software Engineer')){
                match = true
                break;
            }
        }
    expect(match).toBeTruthy()
    }
    else{
        console.log('No records found with given text')
    }


    await page.waitForTimeout(3000)
})