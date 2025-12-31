import { Page, Locator, expect } from '@playwright/test';

export interface CheckoutFormData {
  firstname: string;
  lastname: string;
  email: string;
  zipcode: string;
}

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutTitle = page.getByTestId('top-controller-container');
  }

  async verifyCheckoutPageIsDisplayed() {
    await expect(this.checkoutTitle).toContainText('check out');
  }

  async fillCustomerInformation(data: CheckoutFormData) {
    await this.page.getByTestId('firstname-field').click();
    await this.page.getByTestId('firstname-field').fill(data.firstname);
    await this.page.getByTestId('lastname-field').click();
    await this.page.getByTestId('lastname-field').fill(data.lastname);
    await this.page.getByTestId('email-field').click();
    await this.page.getByTestId('email-field').fill(data.email);
    await this.page.getByTestId('zipcode-field').click();
    await this.page.getByTestId('zipcode-field').fill(data.zipcode);
  }

  async confirmPayment() {
    await this.page.getByTestId('confirm-payment-button').click();
  }

  async verifyOrderConfirmation() {
    await expect(this.page.getByTestId('thank-you-container')).toContainText('Thank you for your order.');
  }
}

