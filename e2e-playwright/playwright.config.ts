import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    // UI tests on the Sauce Demo shop
    {
      name: 'chromium',
      testDir: './tests',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test' },
    },
    {
      name: 'firefox',
      testDir: './tests',
      use: { ...devices['Desktop Firefox'], baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test' },
    },
    // API tests on Restful Booker, no browser needed
    {
      name: 'api',
      testDir: './api-tests',
      use: { baseURL: 'https://restful-booker.herokuapp.com' },
    },
  ],
});
