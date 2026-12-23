import { Locator, Page } from '@playwright/test';

export class OrderConfirmationPage {
  readonly successMessage: Locator;
  readonly orderNumber: Locator;
  readonly orderDetailsLink: Locator;
  readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.successMessage = page.getByText('Your order has been successfully processed!');
    this.orderNumber = page.locator('.details .order-number');
    this.orderDetailsLink = page.locator('.details a');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }
}
