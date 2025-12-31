import { Locator, Page, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartTitle: Locator;
  readonly cartItems: Locator;


  constructor(page: Page) {
    this.page = page;
    this.cartTitle = page.getByTestId("top-controller-container");
    this.cartItems = page.getByTestId("cart-item");

  }

  async goto() {
    await this.page.goto('https://merchandise-dev.odds.team/cart.html');
  }

  getCartItemByProductCode(productCode: string): Locator {
    return this.cartItems.filter({
      hasText: productCode,
    });
  }
  async removeProductFromCart() {
    await this.page.getByTestId('remove-from-cart-button').click();
  }

  async verifyCartIsEmpty() {
    await expect(this.page.getByTestId('empty-cart-container')).toContainText('No item in cart.');
  }

  async goToCheckout() {
    await this.page.getByTestId('checkout-button').click();
  }
}

