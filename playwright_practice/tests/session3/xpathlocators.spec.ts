import {test,expect, Locator} from '@playwright/test';

test('Xpath Locators', async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/')
    // Absolute Xpath
    const absxpathlogo:Locator = page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]")
    await expect(absxpathlogo).toBeVisible()

    // Relative Xpath
    const relativexpathlogo:Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']")
    await expect(relativexpathlogo).toBeVisible()

    // contains() function in Xpath
    const productlink:Locator = page.locator("//h2/a[contains(@href,'computer')]")
    const productcnt:Number = await productlink.count()
    console.log("Total no. of Products: ", productcnt)
    expect(productcnt).toBeGreaterThan(0)
    console.log("First Product:", await productlink.first().textContent())
    console.log("Nth Product:", await productlink.nth(2).textContent())
    console.log("Last Product:", await productlink.last().textContent())

    let allProducts:string[] = await productlink.allTextContents()
    console.log('All Products:', allProducts)
    for(let title of allProducts){
        console.log(title)
    }

    // starts-with() function in Xpath
    const startswithproduct:Locator = page.locator("//h2/a[starts-with(@href,'/build')]")
    const startswithproductcnt:number = await startswithproduct.count()
    console.log('Product Count:', startswithproductcnt)
    expect(startswithproductcnt).toBeGreaterThan(0)

    // text(), ., normalize-space() functions in Xpath
    // const linktext:Locator = page.locator('//a[normalize-space()="Register"]')
    // const linktext:Locator = page.locator('//a[.="Register"]')
    const linktext:Locator = page.locator('//a[text()="Register"]')
    await expect(linktext).toBeVisible()

    // last() and position() function in Xpath
    const lastelem:Locator = page.locator("//div[@class='column follow-us']/ul/li[last()]")
    await expect(lastelem).toBeVisible()
    console.log('Last Element Text:',await lastelem.textContent())

    const nthelem:Locator = page.locator("//div[@class='column follow-us']/ul/li[position()=2]")
    await expect(nthelem).toBeVisible()
    console.log('Nth Element Text:',await nthelem.textContent())

})