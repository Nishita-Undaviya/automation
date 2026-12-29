import {test, expect, Locator} from '@playwright/test'

const URL = 'https://testautomationpractice.blogspot.com/'
test.beforeEach('URL Test Runs Before Each', async ({page})=>{
    await page.goto(URL,{waitUntil: 'domcontentloaded'})
});

test('Simple Dialog', async ({page})=>{

    page.on('dialog', (dialog) => {
        console.log('Dialog type is',dialog.type());
        expect(dialog.type()).toContain('alert')
        console.log('Dialog Content',dialog.message());
        expect(dialog.message()).toContain('I am an alert box!')
        dialog.accept();
    })
    await page.locator('#alertBtn').click()

    await page.waitForTimeout(5000)
})

test('Confirmation Dialog', async ({page})=>{

    page.on('dialog', (dialog) => {
        console.log('Dialog type is',dialog.type());
        expect(dialog.type()).toContain('confirm')
        console.log('Dialog Content',dialog.message());
        expect(dialog.message()).toContain('Press a button!')
        // dialog.dismiss();
        dialog.accept();
    })
    await page.locator('#confirmBtn').click()
    const text:string = await page.locator('#demo').innerText()
    console.log(text)
    // await expect(page.locator('#demo')).toHaveText('You pressed Cancel!')
    await expect(page.locator('#demo')).toHaveText('You pressed OK!')
    await page.waitForTimeout(5000)
})

test('Prompt Dialog', async ({page})=>{

    page.on('dialog', (dialog) => {
        console.log('Dialog type is',dialog.type());
        expect(dialog.type()).toContain('prompt')
        console.log(dialog.message());
        expect(dialog.message()).toContain('Please enter your name:')
        expect(dialog.defaultValue()).toContain('Harry Potter')
        // dialog.dismiss();
        dialog.accept('John Doe');
    })
    await page.locator('#promptBtn').click()
    const text:string = await page.locator('#demo').innerText()
    console.log(text)
    // // await expect(page.locator('#demo')).toHaveText('User cancelled the prompt.')
    await expect(page.locator('#demo')).toHaveText('Hello John Doe! How are you today?')
    await page.waitForTimeout(5000)
})