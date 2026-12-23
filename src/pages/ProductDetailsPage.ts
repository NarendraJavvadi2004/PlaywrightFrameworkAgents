import { Locator, Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly productHeading: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly price: Locator;
  readonly addToCompareButton: Locator;
  readonly emailAFriendButton: Locator;

  constructor(private readonly page: Page) {
    this.productHeading = page.locator('.product-name h1');
    this.quantityInput = page.getByRole('textbox', { name: 'Qty:' });
    this.addToCartButton = page.locator('#product-details-form .add-to-cart-button').first();
    this.price = page.locator('.product-price');
    this.addToCompareButton = page.getByRole('button', { name: 'Add to compare list' });
    this.emailAFriendButton = page.getByRole('button', { name: 'Email a friend' });
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.quantityInput.fill(String(quantity));
  }

  async addToCart(quantity = 1): Promise<void> {
    await this.setQuantity(quantity);
    await this.addToCartButton.click();
    await this.page.locator('.bar-notification.success').waitFor({ state: 'visible' });
  }
}
