import{test, expect} from '@playwright/test'
import jsdata from 'fs'
import myExcel from 'xlsx'

function readEmpData(filePath : String, sheetName : String)
{
    const wb = myExcel.readFile(filePath);
    const ws = wb.Sheets[sheetName];
    const dataIs = myExcel.utils.sheet_to_json(ws,{header : 1})
    return dataIs;
    
}


test("Title after Login page", async({page})=>
{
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
    await page.locator(jdata.XPIM).hover();
    await page.waitForTimeout(1000);
    await page.locator(jdata.XADD).click();
    await page.waitForTimeout(2000);
       
    const F = page.frameLocator(jdata.XFRAME);
    await F.locator(jdata.XCOD).fill(EmpList[1][0]);
    await page.waitForTimeout(1000);
    await F.locator(jdata.XLNAME).fill(EmpList[1][1]);

    await F.locator(jdata.XFNAME).fill(EmpList[1][2]);

    await F.locator(jdata.XMNAME).fill(EmpList[1][3]);
    
    await F.locator(jdata.XNNAME).fill(EmpList[1][4]);

    await page.waitForTimeout(2000);

    await F.locator(jdata.XUPLOAD).setInputFiles('./EMPPhoto/Mickymouse.png');
    await page.waitForTimeout(2000);
    await F.locator(jdata.XSAVE).click();
    await page.waitForTimeout(7000);
    await F.locator(jdata.XBACK).click();
    await page.waitForTimeout(2000);


})