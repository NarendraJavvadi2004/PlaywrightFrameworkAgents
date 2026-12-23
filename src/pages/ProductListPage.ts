import { Locator, Page } from '@playwright/test';

export class ProductListPage {
  readonly productLinks: Locator;
  readonly addToCartButtons: Locator;
  readonly priceFilters: Locator;

  constructor(private readonly page: Page) {
    this.productLinks = page.locator('.product-item .product-title a');
    this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    this.priceFilters = page.locator('.price-range-filter a');
  }

  productLink(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  async openProduct(name: string): Promise<void> {
    await this.productLink(name).click();
  }
}
