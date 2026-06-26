import{Page} from "@playwright/test";
import reviewpage from '../pageelements/ReviewPage.json'
import {Webpage} from "../../CommonFunc/Uidata/uicommon"

export class reviewpageclass
{
  page : Page;
  web : Webpage;

    constructor(page : Page)
    {
        this.page = page;              //initializing page
        this.web = new Webpage(page);  //initializing common methods and functions

    }

    async checkOrangeLink()
    {
        await this.web.checkVisible(reviewpage.XReviewLink);
    }
 
     async clickonBack()
    {
        await this.web.myFrameDataClick(reviewpage.XFrame, reviewpage.XBack);
        
    }
    

}
