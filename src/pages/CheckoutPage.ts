import { Locator, Page } from '@playwright/test';
import { envConfig } from '../utils/envConfig.js';

export interface CheckoutAddress {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  country: string;
  state?: string;
  city: string;
  address1: string;
  address2?: string;
  postalCode: string;
  phone: string;
  fax?: string;
}

export class CheckoutPage {
  readonly heading: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly companyInput: Locator;
  readonly countrySelect: Locator;
  readonly stateSelect: Locator;
  readonly cityInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly postalCodeInput: Locator;
  readonly phoneInput: Locator;
  readonly faxInput: Locator;
  readonly billingContinueButton: Locator;
  readonly shippingContinueButton: Locator;
  readonly shippingMethodContinueButton: Locator;
  readonly paymentMethodContinueButton: Locator;
  readonly paymentInfoContinueButton: Locator;
  readonly confirmButton: Locator;
  readonly shippingMethodRadios: Locator;
  readonly paymentMethodRadios: Locator;
  readonly guestCheckoutButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Checkout', level: 1 });
    this.firstNameInput = page.getByLabel('First name:');
    this.lastNameInput = page.getByLabel('Last name:');
    this.emailInput = page.getByLabel('Email:');
    this.companyInput = page.getByLabel('Company:');
    this.countrySelect = page.getByLabel('Country:');
    this.stateSelect = page.getByLabel('State / province:');
    this.cityInput = page.getByLabel('City:');
    this.address1Input = page.getByLabel('Address 1:');
    this.address2Input = page.getByLabel('Address 2:');
    this.postalCodeInput = page.getByLabel('Zip / postal code:');
    this.phoneInput = page.getByLabel('Phone number:');
    this.faxInput = page.getByLabel('Fax number:');
    this.billingContinueButton = page.locator('#billing-buttons-container input[type="button"], #billing-buttons-container input[type="submit"], #billing-buttons-container button');
    this.shippingContinueButton = page.locator('#shipping-buttons-container input[type="button"], #shipping-buttons-container input[type="submit"], #shipping-buttons-container button');
    this.shippingMethodContinueButton = page.locator('#shipping-method-buttons-container input[type="button"], #shipping-method-buttons-container input[type="submit"], #shipping-method-buttons-container button');
    this.paymentMethodContinueButton = page.locator('#payment-method-buttons-container input[type="button"], #payment-method-buttons-container input[type="submit"], #payment-method-buttons-container button');
    this.paymentInfoContinueButton = page.locator('#payment-info-buttons-container input[type="button"], #payment-info-buttons-container input[type="submit"], #payment-info-buttons-container button');
    this.confirmButton = page.locator('#confirm-order-buttons-container input[type="button"], #confirm-order-buttons-container input[type="submit"], #confirm-order-buttons-container button');
    this.shippingMethodRadios = page.locator('input[name="shippingoption"]');
    this.paymentMethodRadios = page.locator('input[name="paymentmethod"]');
    this.guestCheckoutButton = page.getByRole('button', { name: 'Checkout as Guest' });
  }

  async open(): Promise<void> {
    await this.page.goto(`${envConfig.baseUrl}/checkout`);
  }

  async fillBillingAddress(address: CheckoutAddress): Promise<void> {
    await this.firstNameInput.fill(address.firstName);
    await this.lastNameInput.fill(address.lastName);
    await this.emailInput.fill(address.email);
    if (address.company) await this.companyInput.fill(address.company);
    await this.countrySelect.selectOption({ label: address.country });
    if (address.state) await this.stateSelect.selectOption({ label: address.state });
    await this.cityInput.fill(address.city);
    await this.address1Input.fill(address.address1);
    if (address.address2) await this.address2Input.fill(address.address2);
    await this.postalCodeInput.fill(address.postalCode);
    await this.phoneInput.fill(address.phone);
    if (address.fax) await this.faxInput.fill(address.fax);
  }

  async continueBilling(): Promise<void> {
    await this.billingContinueButton.click();
  }

  async continueShippingAddress(): Promise<void> {
    await this.shippingContinueButton.click();
  }

  async continueShippingMethod(): Promise<void> {
    await this.shippingMethodContinueButton.click();
  }

  async continuePaymentMethod(): Promise<void> {
    await this.paymentMethodContinueButton.click();
  }

  async continuePaymentInformation(): Promise<void> {
    await this.paymentInfoContinueButton.click();
  }

  async confirmOrder(): Promise<void> {
    await this.confirmButton.click();
  }

  async selectFirstShippingMethod(): Promise<void> {
    await this.shippingMethodRadios.first().check();
  }

  async selectFirstPaymentMethod(): Promise<void> {
    await this.paymentMethodRadios.first().check();
  }

  async completeGuestCheckout(address: CheckoutAddress): Promise<void> {
    await this.fillBillingAddress(address);
    await this.continueBilling();
    await this.continueShippingAddress();
    await this.selectFirstShippingMethod();
    await this.continueShippingMethod();
    await this.selectFirstPaymentMethod();
    await this.continuePaymentMethod();
    await this.continuePaymentInformation();
    await this.confirmOrder();
  }
}
