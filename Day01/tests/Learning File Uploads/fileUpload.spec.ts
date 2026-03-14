import {test} from "@playwright/test";
import path from "path";

test(`File upload through type attribute`, async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/upload");
    const filePath= path.resolve(__dirname, '../../Data/fileForUpload.txt');
    await page.locator("//input[@id='file-upload']").setInputFiles(filePath);
 //for multiple files, give array of data    await page.locator("//input[@id='file-upload']").last().setInputFiles(["Filepath1, Filepath2"]);
    await page.waitForTimeout(5000);
})

//filechooder event handler for upload
test(`Using File Chooser Event Handler upload a file`, async ({page})=>{
 await page.goto("https://the-internet.herokuapp.com/upload");
  //file chooser

  const fileChooser = page.waitForEvent('filechooser');
  await page.locator("#drag-drop-upload").click();
  const fileUpload = await fileChooser;
   fileUpload.setFiles("../../Data/fileForUpload.txt");
   await page.waitForTimeout(5000);
})

//Download event handler
test.only(`File Download`, async({page})=>{
    await page.goto("https://leafground.com/file.xhtml");
    //declare the event listener for download before clicking
    const filePromise= page.waitForEvent("download");
    await page.getByText("Download",{exact:true}).click()
    const fdownload= await filePromise;
    await fdownload.saveAs("../../Data/"+fdownload.suggestedFilename());

})