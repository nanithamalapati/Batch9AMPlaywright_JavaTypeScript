import{Page} from "@playwright/test";
import addpage from '../pageelements/AddEmployeePage.json'
import {Webpage} from "../../CommonFunc/Uidata/uicommon"

export class addemployeeclass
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
        await this.web.checkVisible(addpage.XAddEmployeeLink);
    }
 
    async EnterIdunderFrame(eid : number)
    {
        await this.web.myFrameEnterDataEle(addpage.XFrame, addpage.XID, eid.toString());
    }
    
    async EnterLastunderFrame(elast : string)
    {
        await this.web.myFrameEnterDataEle(addpage.XFrame, addpage.XLast, elast);
    }

    async EnterFirstunderFrame(efirst : string)
    {
        await this.web.myFrameEnterDataEle(addpage.XFrame, addpage.XFirst, efirst);
    }

    async EnterMidunderFrame(emid : string)
    {
        await this.web.myFrameEnterDataEle(addpage.XFrame, addpage.XMid, emid);
    }

    async EnterNickunderFrame(enick : string)
    {
        await this.web.myFrameEnterDataEle(addpage.XFrame, addpage.XNick, enick);
    }
    
    async uploadFileunderframe()
    {
        await this.web.myFrameUpload(addpage.XFrame, addpage.XPhoto, "./EmpPhotos/Photo1.png");
    }
    
     async clickonSave()
    {
        await this.web.myFrameDataClick(addpage.XFrame, addpage.XSave);
        
    }
    


}
