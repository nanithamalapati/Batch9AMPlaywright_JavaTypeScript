import{test, expect} from '@playwright/test';

test('get started link', async({page}) => {

    await page.goto('http://playwright.dev/');
   
    // click the get started link
  
    await page.waitForTimeout(3000);

    await page.getByRole('link', {name:'Get Started'}).click();

    //expects page to have a heading with the name of installation
     
    await page.waitForTimeout(3000);

   
    await expect(page.getByRole('heading', {name:'Installtion'})).toBeVisible();
});