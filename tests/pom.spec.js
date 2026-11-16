const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test('Page Object Model: navigate to Get started', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.openGetStarted();
  await expect(page).toHaveURL(/.*intro/);
});
