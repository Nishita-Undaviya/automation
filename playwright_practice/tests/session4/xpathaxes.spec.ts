import {test, expect, Locator} from '@playwright/test'

test('Xpath Axes Locator', async ({page})=>{
    await page.goto('https://www.w3schools.com/html/html_tables.asp')
    
    // self Axes
    const selfcell:Locator = page.locator("//td[text()='Germany']/self::td")
    await expect(selfcell).toHaveText('Germany')

    //parent axes
    const parentCell:Locator = page.locator("//td[text()='Austria']/parent::tr")
    await expect(parentCell).toContainText('Ernst Handel')
    
    // child axes
    const childCell:Locator = page.locator("//table[@id='customers']//tr[3]/child::td")
    await expect(childCell).toHaveCount(3)

    // ancestor axes
    const ancestorAxes:Locator = page.locator("//td[text()='Austria']/ancestor::table")
    await expect(ancestorAxes).toHaveAttribute('id','customers')

    // descendant axes
    const descendantAxes:Locator = page.locator('//table[@id="customers"]/descendant::td')
    await expect(descendantAxes).toHaveCount(18)

    // following axes
    const followingAxes:Locator = page.locator("//td[text()='Austria']/following::td")
    await expect(followingAxes).toHaveCount(29)
    const followingPerticularAxes:Locator = page.locator("//td[text()='Austria']/following::td[1]")
    await expect(followingPerticularAxes).toHaveText('Island Trading')

    // following-sibling axes
    const followingsiblingAxes:Locator = page.locator("//td[text()='Francisco Chang']/following-sibling::td")
    await expect(followingsiblingAxes).toHaveCount(1)
    await expect(followingsiblingAxes).toHaveText('Mexico')

    // preceding Axes
    const precedingAxes:Locator = page.locator("//td[text()='Francisco Chang']/preceding::td")
    await expect(precedingAxes).toHaveCount(4)
    await expect(precedingAxes.nth(1)).toHaveText('Maria Anders');

    // preceding-sibling Axes
    const precedingsiblingAxes:Locator = page.locator("//td[text()='Francisco Chang']/preceding-sibling::td")
    await expect(precedingsiblingAxes).toHaveCount(1)
    await expect(precedingsiblingAxes).toHaveText('Centro comercial Moctezuma')
})