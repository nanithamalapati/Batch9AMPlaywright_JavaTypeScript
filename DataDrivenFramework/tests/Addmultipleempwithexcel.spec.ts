import{test, expect} from '@playwright/test'
import jsdata from 'fs'
import myExcel from 'xlsx'

test.describe("Adding multiple employees data using Excel", () =>
{
  let page;
  let context : any;

function readEmpData(filePath : string, sheetName : string)    //handling excel data
{
    const wb = myExcel.readFile(filePath);
    const ws = wb.Sheets[sheetName];
    const dataIs = myExcel.utils.sheet_to_json(ws,{header : 1})
    return dataIs;
    
}

test.beforeAll("Launch my Orange HRM Application", async({browser})=> 
{   
   test.setTimeout(900000); 
   context = await browser.newContext();
   page = await context.newPage();
   console.log("Browser launched Successfully");

})    //ending before all


test("Adding Multiple employees", async({page})=>
{    
    test.setTimeout(900000);
    // read JSON file
    
    const jdata = JSON.parse(jsdata.readFileSync('./ElementsData/applocators.json'));
    const credentials : any = readEmpData('./ElementsData/EMPData.xlsx', 'LoginData');
    const EmpList : any = readEmpData('./ElementsData/EMPData.xlsx', 'EmpInfo');
    
    await page.goto(jdata.URL);

    await page.locator(jdata.XUN).fill(credentials[1][0]);
    await page.locator(jdata.XPW).fill(credentials[1][1]);
    await page.locator(jdata.XSUB).click();
    await page.waitForTimeout(6000);
    await expect(page).toHaveTitle("OrangeHRM");
    
    const XF = page.frameLocator(jdata.XFRAME);
    if (await (XF.locator(jdata.XALLCHECK)).isVisible()) 
    {
  // If it is there, select all and delete
    await XF.locator(jdata.XALLCHECK).check();
    //await page.waitForTimeout(1000);
    await XF.locator(jdata.XDELETE).click();  
    await page.waitForTimeout(1000); 
   } 
   else 
    {
       // If it is not there, log a message and keep going
      console.log("No employees found to delete. Skipping deletion step.");
    }
   
   
    for(let r = 1; r < EmpList.length; r++)
    {
         if (!EmpList[r] || !EmpList[r][0]) 
         {
         console.log(`Skipping empty or broken data at row index: ${r}`);
         continue; 
         }
    await page.waitForTimeout(2000);
    await page.locator(jdata.XPIM).hover();
    await page.waitForTimeout(1000);
    await page.locator(jdata.XADD).click();
    await page.waitForTimeout(2000);
    console.log(`--- Checking Row ${r} ---`);
    console.log("Is EmpList defined?:", !!EmpList);
    console.log(`What is inside EmpList[${r}]?:`, EmpList ? EmpList[r] : "EmpList is missing!");  
    const F = page.frameLocator(jdata.XFRAME);
    await F.locator(jdata.XCOD).fill(EmpList[r][0].toString());
    
    await F.locator(jdata.XLNAME).fill(EmpList[r][1]);
    await page.waitForTimeout(1000);

    await F.locator(jdata.XFNAME).fill(EmpList[r][2]);
    await page.waitForTimeout(1000);

    await F.locator(jdata.XMNAME).fill(EmpList[r][3]);
    await page.waitForTimeout(1000);
    await F.locator(jdata.XNNAME).fill(EmpList[r][4]);

    await page.waitForTimeout(4000);
    
    const photoName = EmpList[r][5];
    await F.locator(jdata.XUPLOAD).setInputFiles(`./EMPPhoto/${photoName}`);

//  await F.locator(jdata.XUPLOAD).setInputFiles('./EMPPhoto/"+ EMPList[r][1] +".jpg');
   // await page.screenshot({path:"./TestEvidences/" +EmpList[r][2]+ "_Beforesave.jpg"})
    await page.waitForTimeout(2000);
    await F.locator(jdata.XSAVE).click();

    await page.waitForTimeout(5000);
  //  await page.screenshot({path:"./TestEvidences/" +EmpList[r][2]+ "_Aftersave.jpg"})
   await F.locator(jdata.XBACK).click();
   
   await page.screenshot({path:"./TestEvidences/" +EmpList[r][2]+ "_AfterAddedEmp.jpg"})
  
   await page.waitForTimeout(1000);
   
   console.log("Employee" + EmpList[r][2] + "Added Successfully")
} // for loop end

}) // ending test case

test.afterAll("Closing the browser", async()=>
{
    await context.close();
    console.log("The test case executed successfully");
})


}) //ending of Describe


