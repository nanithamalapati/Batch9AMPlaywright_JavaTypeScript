
import{test, expect} from '@playwright/test'
import {homepageclass} from '../PageObjects/pagesteps/Homepage'
import {pimpageclass} from '../PageObjects/pagesteps/PimPage'

let hp : homepageclass;
let pim : pimpageclass;

test.describe("Test Scenario Based on Handling Pim Page", async()=>
{
   
test.beforeEach(async({page})=>
{
     hp = new homepageclass(page);     // create an object for HomePage class
     pim = new pimpageclass(page);     // create an object reference for PIMpage class
})

test("Test Case 1: verifying PIM page", async({page})=>
{
   hp.myAppURL();
   await page.waitForTimeout(3000);
   hp.EnterUserName();
   await page.waitForTimeout(1000);
   hp.EnterPassword();
   await page.waitForTimeout(1000);
   hp.clickonLogin();
   await page.waitForTimeout(3000);
   pim.AfterLoginLogo();
   await page.waitForTimeout(1000);
   pim.AfterLoginText();
   await page.waitForTimeout(1000);
   pim.Pimhover();
   await page.waitForTimeout(1000);
   pim.ClickonAddemployee();
   await page.waitForTimeout(3000);
   })


})
