// tests/scenario1-simple-form.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Scenario 1: Simple Form Demo', () => {
  test('should enter a message and validate it is displayed', async ({ page }) => {
    // Capture browser console logs
    page.on('console', (msg) =>
      console.log(`[BROWSER CONSOLE] ${msg.type()}: ${msg.text()}`)
    );

    // Step 1: Open Selenium Playground
    await page.goto('https://www.testmuai.com/selenium-playground/');

    // Step 2: Click "Simple Form Demo" — Locator 1: getByText (link text)
    await page.getByText('Simple Form Demo').click();

    // Step 3: Validate URL contains "simple-form-demo"
    await expect(page).toHaveURL(/simple-form-demo/);

    // Step 4 & 5: Define message variable and type it into the input
    const message: string = 'Welcome to TestMu AI';

    // Locator 2: getByPlaceholder
    const messageInput = page.getByPlaceholder('Please enter your Message');
    await messageInput.fill(message);

    // Step 6: Click "Get Checked Value" — Locator 3: getByRole
    await page.getByRole('button', { name: 'Get Checked Value' }).click();

    // Step 7: Validate the message shown in the "Your Message:" panel
    const yourMessage = page.locator('#message');
    await expect(yourMessage).toHaveText(message);

    console.log(`✅ Scenario 1 passed — message displayed: "${message}"`);
  });
});
