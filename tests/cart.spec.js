const { test, expect } = require('@playwright/test');

const USER = process.env.TEST_USER;
const PASS = process.env.TEST_PASSWORD;

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USER);
    await page.getByPlaceholder('Password').fill(PASS);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
  });

  test('adding one available product to an empty cart sets count to 1 and lists the product', async ({ page }) => {
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);

    const productName = 'Sauce Labs Backpack';
    await page.locator('.inventory_item')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item-name')).toHaveText(productName);
  });
});
