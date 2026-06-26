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
    await page.waitForTimeout(6000);
    await expect(page).toHaveTitle("OrangeHRM");
    await page.locator(jdata.XPIM).hover();
    await page.waitForTimeout(1000);
    await page.locator(jdata.XADD).click();
    await page.waitForTimeout(2000);
    
    const F = page.frameLocator(jdata.XFRAME);
    await F.locator(jdata.XCOD).fill("JD123");
    await page.waitForTimeout(1000);
    await F.locator(jdata.XLNAME).fill("Nani");

    await F.locator(jdata.XFNAME).fill("Lakshmi");

    await F.locator(jdata.XMNAME).fill("Bolla");
    
    await F.locator(jdata.XNNAME).fill("Lucky");

    await page.waitForTimeout(2000);

    await F.locator(jdata.XUPLOAD).setInputFiles('./EMPPhoto/Mickymouse.png');
    await page.waitForTimeout(2000);
    await F.locator(jdata.XSAVE).click();
    await page.waitForTimeout(7000);
    await F.locator(jdata.XBACK).click();
    await page.waitForTimeout(2000);

})
