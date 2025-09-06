import { test, chromium, firefox } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });

test("Launch Redbus", async ({})=>{
  const Browser = await chromium.launch({headless:false, channel:'msedge'});
  
  const Context = await Browser.newContext({
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
    ignoreHTTPSErrors: true,
  });
  const page = await Context.newPage();
  await page.goto("https://www.redbus.in");
  console.log(`The title of the page is ${await page.title()}`);
})
test("Launch Flipkart", async ({})=>{
  const Browser = await firefox.launch({headless:false});
  const Context = await Browser.newContext({
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
    ignoreHTTPSErrors: true,
  });
  const page = await Context.newPage();
  await page.goto("https://www.flipkart.com");
  console.log(`The title of the page is ${await page.title()}`);
})

