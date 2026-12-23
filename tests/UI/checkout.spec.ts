import { test, expect } from '../../src/fixtures/baseFixture.js';
import { readJsonData } from '../../src/utils/dataReader.js';
import { CheckoutAddress } from '../../src/pages/CheckoutPage.js';

interface CheckoutData {
  guestAddress: CheckoutAddress;
  invalidAddress: {
    email: string;
    postalCode: string;
    phone: string;
  };
}

interface ProductData {
  product: { slug: string };
}

const checkoutData = readJsonData<CheckoutData>('checkoutData.json');
const productData = readJsonData<ProductData>('productData.json');

test.describe('Checkout', () => {
  test('CHK-003 - malformed checkout email is rejected', async ({
    cartPage,
    checkoutPage,
    productDetailsPage,
    page,
  }) => {
    await page.goto(`/${productData.product.slug}`);
    await productDetailsPage.addToCart(1);
    await cartPage.open();
    await cartPage.acceptTermsAndCheckout();
    await expect(checkoutPage.heading).toBeVisible();

    await checkoutPage.fillBillingAddress({
      ...checkoutData.guestAddress,
      email: checkoutData.invalidAddress.email,
      postalCode: '',
      phone: '',
    });
    await checkoutPage.continueBilling();
    await expect(checkoutPage.emailInput).toBeVisible();
  });

  test('CHK-001 - guest checkout reaches confirm order', async ({
    cartPage,
    checkoutPage,
    productDetailsPage,
    page,
  }) => {
    await page.goto(`/${productData.product.slug}`);
    await productDetailsPage.addToCart(1);
    await cartPage.open();
    await cartPage.acceptTermsAndCheckout();
    await expect(checkoutPage.heading).toBeVisible();

    await checkoutPage.fillBillingAddress(checkoutData.guestAddress);
    await checkoutPage.continueBilling();
    await checkoutPage.continueShippingAddress();
    await checkoutPage.selectFirstShippingMethod();
    await checkoutPage.continueShippingMethod();
    await checkoutPage.selectFirstPaymentMethod();
    await checkoutPage.continuePaymentMethod();
    await checkoutPage.continuePaymentInformation();
    await expect(checkoutPage.confirmButton).toBeVisible();
  });
});
