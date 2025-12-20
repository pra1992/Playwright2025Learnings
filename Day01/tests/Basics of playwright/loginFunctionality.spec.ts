import { test } from "@playwright/test";

test("Login functionality", async ({ page }) => {

    await page.goto("http://leaftaps.com/opentaps/control/main");

    await console.log(`The title of the page is  ${await page.title()} `);

    await page.locator("input[id='username']").fill("DemoSalesManager");

    await page.locator("input[id='password']").fill("crmsfa");

    await page.locator("input[type='submit']").click();

    const title = await page.title();

    console.log(title);

    await page.waitForTimeout(3000);

})



test.only(`Navigating to the dashboard using reusable locator`, async ({ page }) => {

    await page.goto("http://leaftaps.com/opentaps/control/main");

    const reusableLocator = page.locator("//input[@class='inputLogin']");

    await reusableLocator.nth(0).fill("DemoSalesManager");

    await reusableLocator.nth(1).fill("crmsfa");
    await page.locator("input[type='submit']").click();
    await page.locator("//a[contains(text(),'CRM/SFA')]").click();
    (await page.title()).match(`My Home | opentaps CRM`);



})