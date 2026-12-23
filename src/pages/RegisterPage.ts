import { Locator, Page } from '@playwright/test';
import { envConfig } from '../utils/envConfig.js';

export interface RegistrationData {
  gender?: 'Male' | 'Female';
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export class RegisterPage {
  readonly heading: Locator;
  readonly maleRadio: Locator;
  readonly femaleRadio: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly validationSummary: Locator;
  readonly firstNameError: Locator;
  readonly emailError: Locator;
  readonly confirmPasswordError: Locator;
  readonly fieldErrors: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Register', level: 1 });
    this.maleRadio = page.getByRole('radio', { name: 'Male', exact: true });
    this.femaleRadio = page.getByRole('radio', { name: 'Female', exact: true });
    this.firstNameInput = page.getByLabel('First name:');
    this.lastNameInput = page.getByLabel('Last name:');
    this.emailInput = page.getByLabel('Email:');
    this.passwordInput = page.getByLabel('Password:', { exact: true });
    this.confirmPasswordInput = page.getByLabel('Confirm password:');
    this.registerButton = page.getByRole('button', { name: 'Register', exact: true });
    this.validationSummary = page.locator('.validation-summary-errors');
    this.firstNameError = page.locator('[data-valmsg-for="FirstName"]');
    this.emailError = page.locator('[data-valmsg-for="Email"]');
    this.confirmPasswordError = page.locator('[data-valmsg-for="ConfirmPassword"]');
    this.fieldErrors = page.locator('.field-validation-error');
  }

  async open(): Promise<void> {
    await this.page.goto(`${envConfig.baseUrl}/register`);
  }

  async register(data: RegistrationData): Promise<void> {
    if (data.gender === 'Male') await this.maleRadio.check();
    if (data.gender === 'Female') await this.femaleRadio.check();
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    await this.confirmPasswordInput.fill(data.confirmPassword);
    await this.registerButton.click();
  }

  getRegistrationSuccessMessage(): Locator {
    return this.page.getByText('Your registration completed');
  }
}
