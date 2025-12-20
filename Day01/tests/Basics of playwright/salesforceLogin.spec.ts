import { test } from "@playwright/test";

test(`login to the salesforce application and verify title`, async({page})=> {
   await page.goto("https://login.salesforce.com/");

   await page.locator("input[id='username']").fill("vidyar@testleaf.com");
   await page.locator("input[id='password']").fill("Sales@123");
   await page.locator("input[id='Login']").click();
   const title = await page.title();

   await console.log(`The title of the landing page is ${title}`);


})