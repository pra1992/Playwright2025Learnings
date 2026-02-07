import {test} from "@playwright/test";
test (`handling different kind of alerts`, async ({page})=>{
  
    await page.goto("https://leafground.com/alert.xhtml");
    //alert simple dialog
   const simpleDialog=  await page.locator("//h5[text()=' Alert (Simple Dialog)']//following-sibling::button");
   const confirmDialog = await page.locator(".card").filter({hasText: " Alert (Confirm Dialog)"}).locator("button");
   const promptDialog = page.locator(".card").filter({hasText: " Alert (Prompt Dialog)"}).locator("button").filter({hasText:"Show"});

  //Event Listener
  page.on(`dialog`, async (dialog:any)=>{
   const message = dialog.message;
   console.log(message);

   const type = dialog.type();
   console.log(`The type of alert ${type}`);

   if(type === 'confirm'){
    await dialog.accept();
   }
   else if(type === 'prompt'){
    await dialog.accept("Prasanth")
   }
   else{
    dialog.dismiss();
   }

  }) 
await simpleDialog.click();
await page.waitForTimeout(5000);

await confirmDialog.click();
await page.waitForTimeout(5000);

await promptDialog.click();
await page.waitForTimeout(5000);

})