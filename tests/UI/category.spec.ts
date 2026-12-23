import { test, expect } from '../../src/fixtures/baseFixture.js';
import { readJsonData } from '../../src/utils/dataReader.js';

interface ProductData {
  category: string;
  categorySlug: string;
}

const productData = readJsonData<ProductData>('productData.json');

test.describe('Product Categories', () => {
  test('CAT-001 - category page loads with matching heading', async ({ categoryPage }) => {
    await categoryPage.open(productData.categorySlug);
    await expect(categoryPage.categoryHeading).toHaveText(productData.category);
  });

  test('CAT-002 - top and sidebar category navigation expose the same category', async ({ categoryPage }) => {
    await categoryPage.open(productData.categorySlug);
    await expect(categoryPage.categoryLink(productData.category)).toBeVisible();
    await expect(categoryPage.sidebarCategoryLink(productData.category)).toBeVisible();
  });

  test('CAT-003 - category sorting controls are available', async ({ categoryPage }) => {
    await categoryPage.open(productData.categorySlug);
    await expect(categoryPage.sortBySelect).toBeVisible();
    await expect(categoryPage.pageSizeSelect).toBeVisible();
    await expect(categoryPage.viewAsSelect).toBeVisible();
  });
});
