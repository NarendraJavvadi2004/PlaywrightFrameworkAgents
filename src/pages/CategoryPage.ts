import { Locator, Page } from '@playwright/test';
import { envConfig } from '../utils/envConfig.js';

export class CategoryPage {
  readonly categoryHeading: Locator;
  readonly topCategoryLinks: Locator;
  readonly sidebarCategoryLinks: Locator;
  readonly sortBySelect: Locator;
  readonly pageSizeSelect: Locator;
  readonly viewAsSelect: Locator;

  constructor(private readonly page: Page) {
    this.categoryHeading = page.locator('.page-title h1');
    this.topCategoryLinks = page.locator('.top-menu > li > a');
    this.sidebarCategoryLinks = page.locator('.block-category-navigation a');
    this.sortBySelect = page.locator('#products-orderby');
    this.pageSizeSelect = page.locator('#products-pagesize');
    this.viewAsSelect = page.locator('#products-viewmode');
  }

  async open(categorySlug: string): Promise<void> {
    await this.page.goto(`${envConfig.baseUrl}/${categorySlug}`);
  }

  categoryLink(name: string): Locator {
    return this.topCategoryLinks.filter({ hasText: name });
  }

  sidebarCategoryLink(name: string): Locator {
    return this.sidebarCategoryLinks.filter({ hasText: name });
  }
}
