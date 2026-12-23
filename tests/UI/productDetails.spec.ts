import { test, expect } from '../../src/fixtures/baseFixture.js';
import { readJsonData } from '../../src/utils/dataReader.js';

interface ProductData {
  categorySlug: string;
  product: {
    name: string;
    slug: string;
    validQuantity: number;
  };
}

const productData = readJsonData<ProductData>('productData.json');

test.describe('Product Details', () => {
  test('PDT-001 - product detail renders name, quantity, and add-to-cart', async ({ productDetailsPage, page }) => {
    await page.goto(`/${productData.product.slug}`);
    await expect(productDetailsPage.productHeading).toHaveText(productData.product.name);
    await expect(productDetailsPage.quantityInput).toHaveValue('1');
    await expect(productDetailsPage.addToCartButton).toBeVisible();
  });

  test('PDT-003 - valid quantity adds product to cart', async ({ productDetailsPage, page }) => {
    await page.goto(`/${productData.product.slug}`);
    await productDetailsPage.addToCart(productData.product.validQuantity);
    await expect(page.locator('#topcartlink a')).toContainText('(2)');
  });
});
