
import{test, expect} from '@playwright/test'
import {homepageclass} from '../PageObjects/pagesteps/Homepage'
import {pimpageclass} from '../PageObjects/pagesteps/PimPage'
import {addemployeeclass} from '../PageObjects/pagesteps/AddEmployeePage'
import {reviewpageclass} from '../PageObjects/pagesteps/ReviewPage'

let hp : homepageclass;
let pim : pimpageclass;
let addemp : addemployeeclass;
let revp : reviewpageclass;

test.describe("Test Scenario Based on Adding employee to the list", async()=>
{
   
test.beforeEach(async({page})=>
{
     hp = new homepageclass(page);     // create an object for HomePage class
     pim = new pimpageclass(page); 
     addemp = new addemployeeclass(page);   // create an object reference for PIMpage class
     revp = new reviewpageclass(page);

 })

test("Test Case 1: Adding one employee to the table/list", async({page})=>
{
   hp.myAppURL();
   await page.waitForTimeout(3000);
   hp.EnterUserName();
   await page.waitForTimeout(1000);
   hp.EnterPassword();
   await page.waitForTimeout(1000);
   hp.clickonLogin();
   await page.waitForTimeout(3000);
   pim.Pimhover();
   await page.waitForTimeout(1000);
   pim.ClickonAddemployee();
   await page.waitForTimeout(3000);
   addemp.EnterIdunderFrame(1234);
   await page.waitForTimeout(1000);
   addemp.EnterLastunderFrame("hello");
   await page.waitForTimeout(1000);
   addemp.EnterFirstunderFrame("My");
   await page.waitForTimeout(1000);
   addemp.EnterMidunderFrame("world");
   await page.waitForTimeout(1000);
   addemp.EnterNickunderFrame("vCube");
   await page.waitForTimeout(1000);
   addemp.uploadFileunderframe();
   await page.waitForTimeout(1000);
   addemp.clickonSave();
   await page.waitForTimeout(3000);
   revp.clickonBack();
   await page.waitForTimeout(3000);
   })


})
