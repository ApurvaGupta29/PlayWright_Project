// @ts-check
const { defineConfig, devices, chromium } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({
  testDir: './tests',
  timeout: 400000,
  expect :{
      timeout: 300000
  },
  reporter:"html",
  use: {
    browserName:"chromium",
  }
  // fullyParallel: true,
  // forbidOnly: !!process.env.CI,
  // retries: process.env.CI ? 2 : 0,
  // workers: process.env.CI ? 1 : undefined,
  // reporter: [['html', { open: 'never' }], ['list']],
  // use: {
  //   baseURL: process.env.BASE_URL || 'https://playwright.dev',
  //   trace: 'on-first-retry',
  //   screenshot: 'only-on-failure',
  //   video: 'retain-on-failure',
  // },
  // projects: [
  //   { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  //   { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  //   { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  // ],
});
