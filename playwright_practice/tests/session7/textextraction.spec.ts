import {test, expect, Locator} from '@playwright/test'

test('Text Extract from Page', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    const products:Locator = page.locator('.product-title')

    // innerText() vs textContent()
    const productcnt:number = await products.count(); 
    for(let i=0; i<productcnt; i++) {
        // const innertext:string = await products.nth(i).innerText() //returns only text/string
        // console.log(innertext)
        const textcontent:string|null = await products.nth(i).textContent() //returns text as well as null characters too
        console.log(textcontent)
        console.log(textcontent?.trim())
    }

    // allInnterText() vs allTextContent()
    const allinnertext:string[] = await products.allInnerTexts()
    console.log('All Innter Text',allinnertext)

    const alltextcontents:string[] = await products.allTextContents()
    console.log('All Text contents', alltextcontents)
    const tripproductname:string[] = alltextcontents.map(text => text.trim())
    console.log('Trimmed All Text contents', tripproductname)

    // all() - convert to Locator to Locator[]
    const allproductnm:Locator[] = await products.all()
    console.log(allproductnm)
    // console.log(await allproductnm[1].innerText())

    console.log('\nReturns value..... For OF loop')
    for(const prnm of allproductnm){
        console.log(await prnm.innerText())
    }

    //returns index
    console.log('\nReturns Index.... For IN loop')
    for(let i in allproductnm){
        console.log(await allproductnm[i].innerText())
    }
})