// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

const capabilities = {
  browserName: 'Chrome',
  browserVersion: 'latest',
  'LT:Options': {
    username: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    video: true,
    record: true,
    visual: true,
    network: true,
    console: true,
    terminal: true,
    tunnel: false,
    build: 'Playwright 101 Assignment',
    project: 'TestMu AI Certification',
  },
};

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  expect: { timeout: 10000 },
  fullyParallel: true,
  retries: 1,
  workers: 2,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    headless: false,
    screenshot: 'on',
    video: 'on',
    trace: 'on',
    launchOptions: {
      args: ['--enable-logging'],
    },
  },

  projects: [
    // --- Local execution ---
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    // --- TestMu AI / LambdaTest cloud (uncomment to use) ---
    // {
    //   name: 'Windows 10 - Chromium',
    //   use: {
    //     connectOptions: {
    //       wsEndpoint: `wss://cdp.testmuai.com?capabilities=${encodeURIComponent(
    //         JSON.stringify({
    //           ...capabilities,
    //           'LT:Options': {
    //             ...capabilities['LT:Options'],
    //             platform: 'Windows 10',
    //             browserName: 'Chrome',
    //           },
    //         })
    //       )}`,
    //     },
    //   },
    // },
    // {
    //   name: 'macOS Catalina - Firefox',
    //   use: {
    //     connectOptions: {
    //       wsEndpoint: `wss://cdp.testmuai.com?capabilities=${encodeURIComponent(
    //         JSON.stringify({
    //           ...capabilities,
    //           'LT:Options': {
    //             ...capabilities['LT:Options'],
    //             platform: 'macOS Catalina',
    //             browserName: 'Firefox',
    //             browserVersion: 'latest',
    //           },
    //         })
    //       )}`,
    //     },
    //   },
    // },
  ],
});
