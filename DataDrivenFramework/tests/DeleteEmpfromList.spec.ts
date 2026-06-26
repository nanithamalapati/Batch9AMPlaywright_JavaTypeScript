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


test("Deleting employees individually", async({page})=>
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
    await page.waitForTimeout(2000);
    await page.locator(jdata.XPIM).hover();
    await page.waitForTimeout(1000);
    await page.locator(jdata.XEMPLIST).click();
    await page.waitForTimeout(2000);
    
    for(let r = 1; r < EmpList.length; r++)
    {

        if (!EmpList[r] || !EmpList[r][0]) 
        {
        console.log(`Skipping empty or broken data at row index: ${r}`);
        continue; 
        }
    
    const F = page.frameLocator(jdata.XFRAME);
    
    // Search for the employee using their ID
    await F.locator(jdata.XSEARCH_BY).selectOption({ label: 'Emp. ID'});
    await page.waitForTimeout(1000);
     
    await F.locator(jdata.XSEARCH).fill(EmpList[r][0].toString());
    await page.waitForTimeout(1000);

    await F.locator(jdata.XSEARCHBUTTON).click();    // Click Search button
    await page.waitForTimeout(2000);

    //const nameElements = page.locator("//table[@class='data-table']/tbody/tr/td/a")
    //Click on the employee link in the search results table to open their profile
    await F.locator(jdata.XCHECKBOX).check();
    
    await page.waitForTimeout(2000);
    
  //  await page.screenshot({path:"./TestEvidences/" +EmpList[r][2]+ "_BeforeDelete.jpg"})
   
    //Click the Edit button on the employee profile page
    await F.locator(jdata.XDELETE).click();
    
    await page.waitForTimeout(2000); 
    
    await page.screenshot({path:"./TestEvidences/" +EmpList[r][5]+ "_AfterDelete.jpg"})

    await page.waitForTimeout(2000);
    console.log("Employee" + EmpList[1][5] +" Deleted Successfully")
} // for loop end

}) // ending test case

test.afterAll("Closing the browser", async()=>
{
    await context.close();
    console.log("The test case executed successfully");
})


}) //ending of Describe


