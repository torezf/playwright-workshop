import { test, expect, Page } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';


// test('user can add item to cart and check out successfully', async ({ page }) => {
//   const loginPage = new LoginPage(page);
//   const productPage = new ProductPage(page);
//   const cartPage = new CartPage(page);
//   const checkoutPage = new CheckoutPage(page);

//   await test.step('Navigate to login page and login', async () => {
//     await loginPage.goto();
//     await loginPage.login('customer1', 'password');
//     await expect(productPage.shopTitle).toBeVisible();
//   });

//   await test.step('Add item to cart', async () => {
//     await productPage.addItemToCart(1);
//     await expect(page.getByTestId("cart-items-count")).toHaveText("1");
//   });
//   await test.step('Navigate to cart page', async () => {
//     await cartPage.goto();
//     await expect(cartPage.cartTitle).toBeVisible();
//   });
// });


test('user can complete full checkout flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await test.step('Navigate to login page and verify login form', async () => {
    await loginPage.goto();
    await loginPage.verifyLoginFormIsVisible();
  });

  await test.step('Login with valid credentials', async () => {
    await loginPage.login('customer1', 'password');
    await expect(productPage.shopTitle).toBeVisible();
  });

  await test.step('Add item to cart', async () => {
    await productPage.addItemToCart(1);
    await expect(page.getByTestId("cart-items-count")).toHaveText("1");
  });

  await test.step('Navigate to cart page', async () => {
    await cartPage.goto();
    await expect(cartPage.getCartItemByProductCode("0000000002")).toHaveCount(1);
  });

  await test.step('Go to checkout page', async () => {
    await cartPage.goToCheckout();
    await checkoutPage.verifyCheckoutPageIsDisplayed();
  });

  await test.step('Fill customer information', async () => {
    await checkoutPage.fillCustomerInformation({
      firstname: 'Tor',
      lastname: 'ty',
      email: 'tor@mailinator.com',
      zipcode: '12345'
    });
  });

  await test.step('Confirm payment', async () => {
    await checkoutPage.confirmPayment();
  });

  await test.step('Verify order confirmation', async () => {
    await checkoutPage.verifyOrderConfirmation();
  });
});




