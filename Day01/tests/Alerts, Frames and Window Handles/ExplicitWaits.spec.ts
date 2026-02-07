import {expect, test} from "@playwright/test";


test (`wait for visibility of an element and click`, async ({page})=>{

    await page.goto("https://leafground.com/waits.xhtml");

   //for all the locators we have filter method
    // const locateCard= page.locator(".card").filter({hasText: "Wait for Visibility (1 - 10 Sec)"});
    // const buttonToClick = locateCard.getByRole("button").filter({hasText:"Click"});
    // buttonToClick.click();

    //locator chaining and assertion
    await page.locator(".card").filter({hasText : "Wait for Visibility (1 - 10 Sec)"}).getByRole("button").filter({hasText : "Click"}).click();

    await expect(page.locator(".card").filter({hasText: "Wait for Visibility (1 - 10 Sec)"}).getByRole("button").filter({hasText: "I am here"})).toBeVisible({timeout:10000});

})

test (`wait for invisibility of an element and click`, async ({page})=>{

    await page.goto("https://leafground.com/waits.xhtml");

   //for all the locators we have filter method
    // const locateCard= page.locator(".card").filter({hasText: "Wait for Visibility (1 - 10 Sec)"});
    // const buttonToClick = locateCard.getByRole("button").filter({hasText:"Click"});
    // buttonToClick.click();

    //locator chaining and assertion
    await page.locator(".card").filter({hasText : "Wait for Invisibility (1 - 10 Sec)"}).getByRole("button").filter({hasText : "Click"}).click();

    await expect(page.locator(".card").filter({hasText: "Wait for Invisibility (1 - 10 Sec)"}).getByRole("button").filter({hasText: "I am here"})).toBeHidden({timeout:10000});

})