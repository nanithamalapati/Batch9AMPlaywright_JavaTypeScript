
import{test, expect} from '@playwright/test'
import {homepageclass} from '../PageObjects/pagesteps/Homepage'


let hp : homepageclass;

test.describe("Test Scenario Based on Handling Home Page", async()=>
{
   
test.beforeEach(async({page})=>
{
     hp = new homepageclass(page);     // crreate an object for HomePage class
     hp.myAppURL();
})

test("Test Case 1: Launch My Application", async({page})=>
{
   
   await page.waitForTimeout(3000);
   
})


test("Test Case 2: validating Home Page Logo", async({page})=>
{
   //hp.myAppURL();
   await page.waitForTimeout(3000);
   hp.checkHomeLogo();

})

test("Test Case 3: validating EMP Logo", async({page})=>
{
   //hp.myAppURL();
   await page.waitForTimeout(3000);
   hp.checkempLogo();

})

test("Test Case 4: Getting Home Page Text", async({page})=>
{
  // hp.myAppURL();
   await page.waitForTimeout(3000);
   hp.HomeText();
})

test("Test Case 5: verifying User name field text", async({page})=>
{
   //hp.myAppURL();
   await page.waitForTimeout(3000);
   hp.UserText();
})

test("Test Case 6: verifying Password field text", async({page})=>
{
   //hp.myAppURL();
   await page.waitForTimeout(3000);
   hp.PasswordText();

})

test("Test Case 7: Verifying Ornage HRM link on Home Page footer", async({page})=>
{
   //hp.myAppURL();
   await page.waitForTimeout(3000);
   hp.checkOrangeLink();
})

test("Test Case 8: Login to Application", async({page})=>
{
   //hp.myAppURL();
   await page.waitForTimeout(3000);
   hp.EnterUserName();
   await page.waitForTimeout(1000);
   hp.EnterPassword();
   await page.waitForTimeout(1000);
   hp.clickonLogin();
   await page.waitForTimeout(3000);
})


})
