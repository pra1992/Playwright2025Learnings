import { test, expect } from '@playwright/test';

test.describe('MCP sample test', () => {
  test('should open example page and check title', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example Domain/);
  });

  test('should open leafground alerts page and click all buttons', async ({ page }) => {
    await page.goto('https://leafground.com/alert.xhtml');

    page.on('dialog', async (dialog) => {
      await dialog.accept();
    });

    const buttons = await page.locator('button').elementHandles();
    for (const btn of buttons) {
      await btn.click();
    }
  });
});
