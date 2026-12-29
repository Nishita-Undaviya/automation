import {test,expect,Locator} from '@playwright/test'

const URL = 'https://ui.vision/demo/webtest/frames/'
test.beforeEach('URL Test Runs Before Each', async ({page})=>{
    await page.goto(URL,{waitUntil: 'domcontentloaded'})
});


test('I-Frames using Frame', async ({page})=>{
    const frames = page.frames()
    console.log('Total no. of frames', frames.length)

    const frame = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"});
    if(frame){
        await frame.locator('input[name="mytext1"]').fill('Frame1')
        await page.waitForTimeout(3000)
        // await frame.fill('input[name="mytext1"]','Frame1')
        await frame.locator('input[name="mytext1"]').clear()
    }
    else{
        console.log('Frame does not exist')
    }

    await page.waitForTimeout(2000)

    const framelocator = page.frameLocator('frame[src="frame_1.html"]');
    await framelocator.locator('input[name="mytext1"]').fill('FrameLocator1')

})

test('I-Frames using FrameLocator', async ({page})=>{
    const frames = page.frames()
    console.log('Total no. of frames', frames.length)

    const framelocator = page.frameLocator('frame[src="frame_1.html"]');
    await framelocator.locator('input[name="mytext1"]').fill('FrameLocator1')

    await page.waitForTimeout(2000)
})

test('Nested I-Frames', async ({page})=>{

    const frames = page.frames()
    console.log('Total no. of frames', frames.length)
    await page.waitForTimeout(3000)

    const frame3 = page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'});
    await page.waitForTimeout(3000)

        if(frame3){
            await frame3.locator('input[name="mytext3"]').fill('Frame3')
        await page.waitForTimeout(2000)
            const childframe = frame3.childFrames()
            console.log('Total no. of child frame:',childframe.length)
        }
        else{
            console.log('Nested frame does not exist')
        }

    await page.waitForTimeout(2000)
})