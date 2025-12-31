import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly shopTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.shopTitle = page.getByTestId("shop-title");
  }

  async addItemToCart(itemIndex: number) {
    await this.page.getByTestId('add-to-cart-button').nth(itemIndex).click();
  }
}

