import { Locator, Page } from '@playwright/test';
import { envConfig } from '../utils/envConfig.js';

export class HomePage {
  readonly registerLink: Locator;
  readonly loginLink: Locator;
  readonly cartLink: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly topCategoryLinks: Locator;

  constructor(private readonly page: Page) {
    this.registerLink = page.getByRole('link', { name: 'Register', exact: true }).first();
    this.loginLink = page.getByRole('link', { name: 'Log in', exact: true }).first();
    this.cartLink = page.locator('#topcartlink a');
    this.searchInput = page.locator('#small-searchterms');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.topCategoryLinks = page.locator('.top-menu > li > a');
  }

  async open(): Promise<void> {
    await this.page.goto(envConfig.baseUrl);
  }

  async openRegister(): Promise<void> {
    await this.registerLink.click();
  }

  async openLogin(): Promise<void> {
    await this.loginLink.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async search(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  categoryLink(name: string): Locator {
    return this.page.locator('.top-menu').getByRole('link', { name, exact: true });
  }
}
