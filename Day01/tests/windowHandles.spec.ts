import {test} from "@playwright/test";

test(`Launching diff pages with diff context in tabs and separate windows
    `, async({browser})=>{
     const context1 = await browser.newContext();
     const page1 = await context1.newPage();
     await page1.goto("http://www.amazon.in");
     const page2 = await context1.newPage();
     await page2.goto("http://www.flipkart.in");

     const context2 = await browser.newContext();
     const page3 = await context2.newPage();
     await page3.goto("http://snapdeal.com");

})

test(`Handling Tabs and windows`, async({context,page})=>{
await page.goto("https://www.amazon.in/");
const searchBox = page.locator("#twotabsearchtextbox");
await searchBox.fill("Phones");
await searchBox.press("Enter");
//Create an Event Listener, so as to handle any page or new window opens
 const newPage = context.waitForEvent("page") // since we need to open a page or tab in the same window
await page.locator("//span[contains(text(),'Samsung')]").first().click();
const childPage = await newPage;
await childPage.waitForLoadState('load');
console.log(await childPage.title());
const prices = await childPage.locator(".a-price-whole").allInnerTexts()
console.log(prices);
await childPage.waitForTimeout(3000);
await page.bringToFront();
await page.locator("//span[text()='Get It by Tomorrow']/preceding-sibling::div//i").check();
await page.waitForTimeout(3000);
})

test.only(`Handling multiple concurrent windows`, async({context, page})=>{
     
    await page.goto("https://leafground.com/window.xhtml");

    const [multiplePages] = await Promise.all([
        context.waitForEvent('page'),
        page.getByText("Open Multiple", {exact:true}).click(),
 ])
 const allPages = multiplePages.context().pages;
 console.log(allPages.length),

 for(let page of allPages){
    console.log(page.url());

 }

})