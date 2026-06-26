
import{expect, Page, Locator} from '@playwright/test'


export class Webpage
{
  page : Page;

  constructor(page : Page)
  {
    this.page = page;  // initalising page in contstructor

  }
  
  //elements identified based on locators 

  element(loc: string) : Locator
  {
    return this.page.locator(loc);
  }

  //launch the application

  async launchApp(url: string, title: string)
  {
    await this.page.waitForTimeout(2000);
    await this.page.goto(url);
    expect(this.page).toHaveTitle(title);

  }

  //clear data in the test box (which is not under frame)

  async clearDataEle(loc: string)
  {
    await this.element(loc).clear();
  }
   
  //enter data into the text box (which is not under frame)

  async enterDataEle(loc: string, text: string)
  {
    await this.clearDataEle(loc);
    await this.element(loc).fill(text);
  }

  // click on element (which is not under frame)
  async clickOnEle(loc: string)
  {
    await this.element(loc).click();

  }

   // mouse hover on the element
  async hoverOnEle(loc: string)
  {
    await this.element(loc).hover();

  }

  //select the drop down element
  async dropDownEle(loc: string, opt: string)
  {
    await this.element(loc).selectOption(opt);

  }

  //get the text from the element

  async textEle(loc: string)
  {
    console.log(await this.element(loc).textContent());

  }

  // check the visibility of the element
  async checkVisible(loc: string)
  {
    await expect(this.element(loc)).toBeVisible();
  }
 
  //under frame clear data and refill the data
  async myFrameEnterDataEle(floc : string, loc: string, text: string)
  {
    await this.page.frameLocator(floc).locator(loc).clear();
    await this.page.frameLocator(floc).locator(loc).fill(text);
  }

  //under frame click on element
  async myFrameDataClick(floc : string, loc: string)
  {
    await this.page.frameLocator(floc).locator(loc).click();
    
  }

  //under frame upload file
  async myFrameUpload(floc : string, loc: string, text: string)
  {
    await this.page.frameLocator(floc).locator(loc).setInputFiles(text);
    
  }

  //screenshots
  async screenShotData(text: string)
  {
    await this.page.screenshot({path: text});
  }

}


