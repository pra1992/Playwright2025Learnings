import { test } from "@playwright/test";

test(`Handling Dropdown`, async ({ page }) => {

    await page.goto("http://leaftaps.com/opentaps/control/main");

    await console.log(`The title of the page is  ${await page.title()} `);

    await page.getByLabel('Username').fill('DemoSalesManager');

    await page.getByLabel('Password').fill('crmsfa');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByText('CRM/SFA').click();

    (await page.title()).match(`My Home | opentaps CRM`);

    await page.locator("//a[text()='Leads']").click();

    await page.locator("//a[text()='Create Lead']").click();

    const selectedSourceOption = await page.selectOption("//select[@id='createLeadForm_dataSourceId']", { value: "LEAD_WORDOFMOUTH" });

    console.log(selectedSourceOption);

    const sourceDd = await page.locator("//select[@id='createLeadForm_dataSourceId']");

    sourceDd.click();

    let dropdowmOptions = await page.locator("//select[@id='createLeadForm_dataSourceId']//option");

    let dropdwonOptionsCount = await dropdowmOptions.count();

    for (let i = 0; i < dropdwonOptionsCount; i++) {

        console.log(await dropdowmOptions.nth(i).innerText());

    }


})