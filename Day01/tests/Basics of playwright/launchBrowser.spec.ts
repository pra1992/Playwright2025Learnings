import { chromium,test } from "@playwright/test";

test(`Launch Browser`, async ()=>{

   const browser = await chromium.launch({headless: false, channel: 'chrome'});

   const context = await browser.newContext();

   const page = await context.newPage();

   await page.goto("http://leaftaps.com/opentaps/control/main");

   await console.log(`The title of the page is ${await page.title()}`);

   await page.waitForTimeout(5000);

   await page.close();

   await context.close();

   await browser.close();

})