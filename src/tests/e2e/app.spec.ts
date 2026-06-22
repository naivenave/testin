import { test, expect } from '@playwright/test';

test('should load the react app and show the heading', async ({ page }) => {
    await page.goto('/');

    // Humne abhi sahi kiya tha na 'Get started' wala heading, wahi dhoondhenge
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Get started');
});