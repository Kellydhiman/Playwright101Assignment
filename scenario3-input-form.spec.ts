// tests/scenario3-input-form.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Scenario 3: Input Form Submit', () => {
  test('should validate empty form error and submit successfully', async ({ page }) => {
    page.on('console', (msg) =>
      console.log(`[BROWSER CONSOLE] ${msg.type()}: ${msg.text()}`)
    );

    // Step 1: Open Selenium Playground and click "Input Form Submit"
    await page.goto('https://www.testmuai.com/selenium-playground/');

    // Locator 1: getByText (link text)
    await page.getByText('Input Form Submit').click();

    // Step 2: Click Submit without filling any fields
    // Locator 2: getByRole
    await page.getByRole('button', { name: 'Submit' }).click();

    // Step 3: Assert HTML5 native validation fires on the Name field
    // Locator 3: CSS attribute selector
    const nameField = page.locator('input[name="name"]');
    const isInvalid: boolean = await nameField.evaluate(
      (el: HTMLInputElement) => !el.validity.valid
    );
    expect(isInvalid).toBeTruthy();
    console.log('✅ Empty form validation triggered as expected');

    // Step 4: Fill in all required fields
    await page.locator('input[name="name"]').fill('John Doe');
    await page.locator('input[name="email"]').fill('johndoe@example.com');
    await page.locator('input[name="password"]').fill('SecurePass123');
    await page.locator('input[name="company"]').fill('TestMu Inc.');
    await page.locator('input[name="website"]').fill('https://testmuai.com');

    // Step 5: Select "United States" from the Country dropdown
    // Locator 4: CSS attribute selector on <select>
    await page.locator('select[name="country"]').selectOption({ label: 'United States' });

    await page.locator('input[name="city"]').fill('New York');
    await page.locator('input[name="address_1"]').fill('123 Main Street');
    await page.locator('input[name="address_2"]').fill('Suite 400');
    await page.locator('input[name="state"]').fill('New York');
    await page.locator('input[name="zip"]').fill('10001');

    // Step 6: Submit the filled form
    await page.getByRole('button', { name: 'Submit' }).click();

    // Step 7: Validate the success message
    const successMessage = page.locator('.success-msg, #success-message, .alert-success').first();
    await expect(successMessage).toContainText(
      'Thanks for contacting us, we will get back to you shortly.'
    );

    console.log('✅ Scenario 3 passed — form submitted successfully');
  });
});
