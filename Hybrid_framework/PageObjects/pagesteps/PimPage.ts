import{Page} from "@playwright/test";
import pimpage from '../pageelements/PimPage.json'
import {Webpage} from "../../CommonFunc/Uidata/uicommon"

export class pimpageclass
{
  page : Page;
    web : Webpage;

    constructor(page : Page)
    {
        this.page = page;              //initializing page
        this.web = new Webpage(page);  //initializing common methods and functions

    }

    async AfterLoginLogo()
    {
        await this.web.checkVisible(pimpage.XAfterLoginLogo);
    }
 
    async AfterLoginText()
    {
        await this.web.textEle(pimpage.XAfterLoginText);
    }

    async Pimhover()
    {
        await this.web.hoverOnEle(pimpage.XPIM);
    }

    async ClickonAddemployee()
    {
        await this.web.clickOnEle(pimpage.XADD);
    }



}
