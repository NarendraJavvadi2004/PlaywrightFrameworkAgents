import { test, expect } from '../../src/fixtures/baseFixture.js';
import { readJsonData } from '../../src/utils/dataReader.js';

interface ProductData {
  categorySlug: string;
  searchTerms: {
    exact: string;
    unknown: string;
  };
  product: { name: string };
}

const productData = readJsonData<ProductData>('productData.json');

test.describe('Product Listing', () => {
  test('SRC-001 - exact search returns a matching product', async ({ homePage, productListPage }) => {
    await homePage.open();
    await homePage.search(productData.searchTerms.exact);
    await expect(productListPage.productLink(productData.product.name)).toBeVisible();
  });

  test('SRC-003 - unknown search does not show the target product', async ({ homePage, productListPage }) => {
    await homePage.open();
    await homePage.search(productData.searchTerms.unknown);
    await expect(productListPage.productLink(productData.product.name)).not.toBeAttached();
  });

  test('CAT-004 - category listing exposes products and add-to-cart actions', async ({ categoryPage, productListPage }) => {
    await categoryPage.open(productData.categorySlug);
    await expect(productListPage.productLinks.first()).toBeVisible();
    await expect(productListPage.addToCartButtons.first()).toBeVisible();
  });
});
