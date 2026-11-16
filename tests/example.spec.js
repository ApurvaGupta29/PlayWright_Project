const { test, expect } = require('@playwright/test');

test.only('has title', async ({ page }) => {
  await page.goto('https://www.amazon.in');
  await expect(page).toHaveTitle(/Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in/);
});

test('get started link opens Installation page', async ({ page }) => {
  await page.goto('https://www.amazon.in');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
