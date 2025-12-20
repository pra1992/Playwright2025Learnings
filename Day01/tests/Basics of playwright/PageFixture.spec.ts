import { test } from "@playwright/test";

test("Launch browser using page fixture", async({page})=>{

await page.goto("http://leaftaps.com/opentaps/control/main");

await console.log(`The title of the page is  ${await page.title()}`);

await page.waitForTimeout(5000);

})



