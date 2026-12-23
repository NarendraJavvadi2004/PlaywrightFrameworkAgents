import { Locator, Page } from '@playwright/test';
import { envConfig } from '../utils/envConfig.js';

export class CartPage {
  readonly heading: Locator;
  readonly quantityInputs: Locator;
  readonly removeCheckboxes: Locator;
  readonly updateCartButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly couponInput: Locator;
  readonly giftCardInput: Locator;
  readonly countrySelect: Locator;
  readonly stateSelect: Locator;
  readonly postalCodeInput: Locator;
  readonly estimateShippingButton: Locator;
  readonly termsCheckbox: Locator;
  readonly checkoutButton: Locator;
  readonly guestCheckoutButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Shopping cart', level: 1 });
    this.quantityInputs = page.locator('.qty-input');
    this.removeCheckboxes = page.locator('.remove-from-cart input');
    this.updateCartButton = page.getByRole('button', { name: 'Update shopping cart' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue shopping' });
    this.couponInput = page.locator('.coupon-code');
    this.giftCardInput = page.locator('.giftcard-code');
    this.countrySelect = page.getByLabel('Country:');
    this.stateSelect = page.getByLabel('State / province:');
    this.postalCodeInput = page.getByLabel('Zip / postal code:');
    this.estimateShippingButton = page.getByRole('button', { name: 'Estimate shipping' });
    this.termsCheckbox = page.locator('#termsofservice');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.guestCheckoutButton = page.getByRole('button', { name: 'Checkout as Guest' });
  }

  async open(): Promise<void> {
    await this.page.goto(`${envConfig.baseUrl}/cart`);
  }

  async setQuantity(index: number, quantity: number): Promise<void> {
    await this.quantityInputs.nth(index).fill(String(quantity));
  }

  async updateCart(): Promise<void> {
    await this.updateCartButton.click();
  }

  async removeItem(index = 0): Promise<void> {
    await this.removeCheckboxes.nth(index).check();
    await this.updateCart();
  }

  async acceptTermsAndCheckout(): Promise<void> {
    await this.termsCheckbox.check();
    await this.checkoutButton.click();
    if (await this.guestCheckoutButton.isVisible()) {
      await this.guestCheckoutButton.click();
    }
  }
}
