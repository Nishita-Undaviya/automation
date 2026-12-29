import {test, expect, Locator} from '@playwright/test'

test('Static Tables', async ({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const table:Locator = page.locator("table[name='BookTable']>tbody")
    await expect(table).toBeVisible()

    // count No. of rows in table
    const rows:Locator = table.locator('tr')
    await expect(rows).toHaveCount(7)
    console.log('Total no. rows counts:', await rows.count())
    expect(await rows.count()).toBe(7)

    // count No. of column
    const column:Locator = rows.locator('th')
    await expect(column).toHaveCount(4)
    console.log('Total no. column counts:', await column.count())
    expect(await column.count()).toBe(4)

    //Read data from perticular rows
    const cellsdata:Locator = rows.nth(3).locator('td')
    const allcelldata:string[] = await cellsdata.allInnerTexts()
    console.log(allcelldata)
    await expect(cellsdata).toHaveText([ 'Learn JS', 'Animesh', 'Javascript', '300' ])
    for(const data of allcelldata){
        console.log(data)
    }

    // print all table cell data
    const alltabledata:Locator[] = await rows.all()
    console.log('\n')
    for(let row of alltabledata.slice(1)){
        let alldata:string[] = await row.locator('td').allInnerTexts()
        console.log(alldata.join('\t'))
    }

    const books:string[] = []
    console.log('\nGet book by specific author:')
    for(let row of alltabledata.slice(1)){
        let cell:string[] = await row.locator('td').allInnerTexts()
        const author:string = cell[1]
        const book:string = cell[0]
        console.log('\n')
        if(author == 'Mukesh'){
            console.log(author,'has',book,'book')
            books.push(book)
        }
    }
    expect(books).toHaveLength(2)

    let totalprice:number = 0
    for(let row of alltabledata.slice(1)){
        let cell:string[] = await row.locator('td').allInnerTexts()
        const price:string = cell[3]
        totalprice = totalprice+parseInt(price)        
    }
    console.log('\nTotal Price:',totalprice)
    expect(totalprice).toBe(7100)
});