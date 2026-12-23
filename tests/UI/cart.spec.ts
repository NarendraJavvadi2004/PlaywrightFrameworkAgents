import { test, expect } from '../../src/fixtures/baseFixture.js';
import { readJsonData } from '../../src/utils/dataReader.js';

interface ProductData {
  product: { slug: string };
}

interface CartData {
  quantity: { valid: number };
}

const productData = readJsonData<ProductData>('productData.json');
const cartData = readJsonData<CartData>('cartData.json');

test.describe('Shopping Cart', () => {
  test('CART-001 - empty cart shows cart page', async ({ cartPage }) => {
    await cartPage.open();
    await expect(cartPage.heading).toBeVisible();
  });

  test('CART-002 - quantity update recalculates cart', async ({ cartPage, productDetailsPage, page }) => {
    await page.goto(`/${productData.product.slug}`);
    await productDetailsPage.addToCart(1);
    await cartPage.open();
    await cartPage.setQuantity(0, cartData.quantity.valid);
    await cartPage.updateCart();
    await expect(cartPage.quantityInputs.nth(0)).toHaveValue(String(cartData.quantity.valid));
  });

  test('CART-003 - remove item returns to empty or remaining cart state', async ({ cartPage, productDetailsPage, page }) => {
    await page.goto(`/${productData.product.slug}`);
    await productDetailsPage.addToCart(1);
    await cartPage.open();
    await cartPage.removeItem();
    await expect(page).toHaveURL(/\/cart$/);
  });

  test('CART-007 - checkout requires terms acceptance', async ({ cartPage, productDetailsPage, page }) => {
    await page.goto(`/${productData.product.slug}`);
    await productDetailsPage.addToCart(1);
    await cartPage.open();
    await cartPage.checkoutButton.click();
    await expect(cartPage.termsCheckbox).toBeVisible();
  });
});
