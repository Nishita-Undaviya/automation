import {test, Locator, expect} from '@playwright/test'

const URL = 'https://testautomationpractice.blogspot.com/'
test.beforeEach('URL Test Runs Before Each', async ({page})=>{
    await page.goto(URL)
});

test('Duplicate Dropdown Values Action', async ({page}) => {
    // const dwoptions:Locator = page.locator('#animals>option')
    const dwoptions:Locator = page.locator('#colors>option')

    const options:string[] = (await dwoptions.allTextContents()).map(text=>text.trim())
    const set = new Set<string>(); //Duplicates value not allowed in set
    const duplicate:string[] = []; //Array allowed duplicate value
    for(const op of options){
        if(set.has(op)){
            duplicate.push(op)
        }
        else{
            set.add(op)
        }
    }
    if(duplicate.length > 0){
        console.log('Dropdown have duplicate options')
        console.log('Duplicate Options:' ,duplicate)
    }
    else{
        console.log('Dropdown doesn\'t have duplicate options')
    }
});