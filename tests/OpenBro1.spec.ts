import{test, expect} from '@playwright/test';

test('has title', async({page}) => {

    await page.goto('http://playwright.dev/');
   // expect a title "to contain" sub string
   await page.waitForTimeout(3000);
    await expect(page).toHaveTitle(/Playwright/);

    console.log("verifying  github")
});