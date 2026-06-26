
import{Page} from "@playwright/test";
import hpage from '../pageelements/HomePage.json'
import {Webpage} from "../../CommonFunc/Uidata/uicommon"
import Logindata from "../../Config/UIconfig/AppData.json"


export class homepageclass
{
    page : Page;
    web : Webpage;

    constructor(page : Page)
    {
        this.page = page;              //initializing page
        this.web = new Webpage(page);  //initializing common methods and functions

    }

    async myAppURL()
    {
        await this.web.launchApp(Logindata.uidata.url, Logindata.uidata.title);
    }
    
    async checkHomeLogo()
    {
        await this.web.checkVisible(hpage.XHomeLogo);
    }

    async checkempLogo()
    {
        await this.web.checkVisible(hpage.XEmpLogo);
    }
     
    async HomeText()
    {
        await this.web.textEle(hpage.XHomeText);
    }

    async UserText()
    {
        await this.web.textEle(hpage.XUserText)
    }

    async PasswordText()
    {
        await this.web.textEle(hpage.XPasswordText);
    }

    async checkOrangeLink()
    {
        await this.web.checkVisible(hpage.XOrangeHRMLink);
    }

    async EnterUserName()
    {
        await this.web.enterDataEle(hpage.XUserName, Logindata.uidata.username);
    }

    async EnterPassword()
    {
        await this.web.enterDataEle(hpage.XPassword, Logindata.uidata.password);
    }

    async clickonLogin()
    {
        await this.web.clickOnEle(hpage.XLogin);
    }
    


}

