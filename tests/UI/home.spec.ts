import { test, expect } from '../../src/fixtures/baseFixture.js';

test.describe('Home Page', () => {
  test('HOME-001 - loads with navigation, categories, and search', async ({ homePage, page }) => {
    await homePage.open();

    await expect(page).toHaveURL(/demowebshop\.tricentis\.com\/?$/);
    await expect(page.getByRole('heading', { name: 'Welcome to our store' })).toBeVisible();
    await expect(homePage.registerLink).toBeVisible();
    await expect(homePage.loginLink).toBeVisible();
    await expect(homePage.cartLink).toBeVisible();
    await expect(homePage.searchInput).toBeVisible();
    await expect(homePage.searchButton).toBeVisible();

    for (const category of [
      'Books',
      'Computers',
      'Electronics',
      'Apparel & Shoes',
      'Digital downloads',
      'Jewelry',
      'Gift Cards',
    ]) {
      await expect(homePage.categoryLink(category)).toBeVisible();
    }
  });

  test('HOME-002 - navigation links open account and cart pages', async ({ homePage, page }) => {
    await homePage.open();
    await homePage.openRegister();
    await expect(page).toHaveURL(/\/register$/);

    await homePage.open();
    await homePage.openLogin();
    await expect(page).toHaveURL(/\/login$/);

    await homePage.open();
    await homePage.openCart();
    await expect(page).toHaveURL(/\/cart$/);
  });
});
