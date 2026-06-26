import{test, expect} from '@playwright/test'
import jsdata from 'fs'

test("Title after Login page", async({page})=>
{
    // read JSON file
    
    const jdata = JSON.parse(jsdata.readFileSync('./ElementsData/applocators.json'));

    await page.goto(jdata.URL);

    await page.locator(jdata.XUN).fill("selenium");
    await page.locator(jdata.XPW).fill("selenium");
    await page.locator(jdata.XSUB).click();
    console.log(await page.title());
    await page.waitForTimeout(6000);


})