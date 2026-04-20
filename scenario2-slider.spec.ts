// tests/scenario2-slider.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Scenario 2: Drag & Drop Slider', () => {
  test('should drag "Default value 15" slider to 95', async ({ page }) => {
    page.on('console', (msg) =>
      console.log(`[BROWSER CONSOLE] ${msg.type()}: ${msg.text()}`)
    );

    // Step 1: Open Selenium Playground and click "Drag & Drop Sliders"
    await page.goto('https://www.testmuai.com/selenium-playground/');

    // Locator 1: getByText (link text)
    await page.getByText('Drag & Drop Sliders').click();

    // Locator 2: CSS selector — the "Default value 15" slider by its ID
    const slider = page.locator('#slider3');

    // Locator 3: CSS selector — the range value display element
    const rangeValue = page.locator('#rangeSuccess');

    const targetValue: number = 95;
    const maxValue: number = 100;
    const currentValue: number = 15;

    // Get bounding box to calculate drag coordinates
    const sliderBoundingBox = await slider.boundingBox();

    if (!sliderBoundingBox) {
      throw new Error('Could not get bounding box for the slider element');
    }

    const startX: number =
      sliderBoundingBox.x + sliderBoundingBox.width * (currentValue / maxValue);
    const startY: number =
      sliderBoundingBox.y + sliderBoundingBox.height / 2;
    const targetX: number =
      sliderBoundingBox.x + sliderBoundingBox.width * (targetValue / maxValue);
    const targetY: number = startY;

    // Perform the drag
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(targetX, targetY, { steps: 30 });
    await page.mouse.up();

    // Validate the slider value shows 95
    await expect(rangeValue).toHaveText('95');

    console.log('✅ Scenario 2 passed — slider set to 95');
  });
});
