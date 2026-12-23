import { test, expect } from '../../src/fixtures/baseFixture.js';
import { readJsonData } from '../../src/utils/dataReader.js';
import { CheckoutAddress } from '../../src/pages/CheckoutPage.js';

interface CheckoutData {
  guestAddress: CheckoutAddress;
}

interface ProductData {
  categorySlug: string;
  product: { name: string; slug: string; validQuantity: number };
  searchTerms: { exact: string };
}

const checkoutData = readJsonData<CheckoutData>('checkoutData.json');
const productData = readJsonData<ProductData>('productData.json');

test.describe('End-to-End Shopping Journey', () => {
  test('E2E-001 - search, add, cart, checkout, and confirmation', async ({
    homePage,
    productListPage,
    productDetailsPage,
    cartPage,
    checkoutPage,
    orderConfirmationPage,
  }) => {
    await homePage.open();
    await homePage.search(productData.searchTerms.exact);
    await expect(productListPage.productLink(productData.product.name)).toBeVisible();
    await productListPage.openProduct(productData.product.name);
    await productDetailsPage.addToCart(productData.product.validQuantity);
    await cartPage.open();
    await cartPage.acceptTermsAndCheckout();
    await checkoutPage.completeGuestCheckout(checkoutData.guestAddress);
    await expect(orderConfirmationPage.successMessage).toBeVisible();
  });
});
