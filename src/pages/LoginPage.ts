import { Locator, Page } from '@playwright/test';
import { envConfig } from '../utils/envConfig.js';

export class LoginPage {
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly forgotPasswordLink: Locator;
  readonly loginButton: Locator;
  readonly registerButton: Locator;
  readonly validationSummary: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Welcome, Please Sign In!' });
    this.emailInput = page.getByLabel('Email:');
    this.passwordInput = page.getByLabel('Password:');
    this.rememberMeCheckbox = page.getByRole('checkbox', { name: 'Remember me?' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.validationSummary = page.locator('.validation-summary-errors');
  }

  async open(): Promise<void> {
    await this.page.goto(`${envConfig.baseUrl}/login`);
  }

  async login(email: string, password: string, rememberMe = false): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    if (rememberMe) await this.rememberMeCheckbox.check();
    await this.loginButton.click();
  }

  async logout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Log out', exact: true }).click();
  }

  accountLink(email: string): Locator {
    return this.page.getByRole('link', { name: email, exact: true });
  }
}
