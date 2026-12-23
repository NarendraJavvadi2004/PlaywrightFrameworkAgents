import { test, expect } from '../../src/fixtures/baseFixture.js';
import { readJsonData } from '../../src/utils/dataReader.js';
import { CheckoutAddress } from '../../src/pages/CheckoutPage.js';

interface CheckoutData {
  guestAddress: CheckoutAddress;
}

interface ProductData {
  product: { slug: string };
}

const checkoutData = readJsonData<CheckoutData>('checkoutData.json');
const productData = readJsonData<ProductData>('productData.json');

test.describe('Order Confirmation', () => {
  test('ORD-001 - successful guest checkout shows confirmation', async ({
    cartPage,
    checkoutPage,
    orderConfirmationPage,
    productDetailsPage,
    page,
  }) => {
    await page.goto(`/${productData.product.slug}`);
    await productDetailsPage.addToCart(1);
    await cartPage.open();
    await cartPage.acceptTermsAndCheckout();
    await checkoutPage.completeGuestCheckout(checkoutData.guestAddress);
    await expect(orderConfirmationPage.successMessage).toBeVisible();
  });
});
