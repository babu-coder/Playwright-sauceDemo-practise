import { test, expect } from '@playwright/test';
import LoginPage from '../pages/loginPage.js';
import ProductsPage from '../pages/ProductsPage.js';
import CartPage from '../pages/cartPage.js';
import CheckoutStepOnePage from '../pages/checkoutStepOnePage.js';
import CheckoutStepTwoPage from '../pages/checkoutStepTwoPage.js';
import CheckoutCompletePage from '../pages/CheckoutCompletePage.js';


test.describe('SauceDemo Learn Tests with Page Object Model', () => {
  let loginPage;
  let productsPage;
  let cartPage;
  let checkoutStepOnePage;
  let checkoutStepTwoPage;
  let checkoutCompletePage;

  test.beforeEach(async ({ page }) => {
    // Initialize all page objects
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutStepOnePage = new CheckoutStepOnePage(page);
    checkoutStepTwoPage = new CheckoutStepTwoPage(page);
    checkoutCompletePage = new CheckoutCompletePage(page);

    // Navigate to login page
    await loginPage.navigate();
  });

  test('Complete end-to-end purchase flow', async ({ page }) => {
    // Login
    await loginPage.login('standard_user', 'secret_sauce');
    expect(await productsPage.isPageLoaded()).toBeTruthy();

    // Add products to cart
    await productsPage.addMultipleProducts(['backpack', 'bike-light']);
    expect(await productsPage.getCartItemCount()).toBe('2');

    // Go to cart
    await productsPage.goToCart();
    expect(await cartPage.isPageLoaded()).toBeTruthy();
    expect(await cartPage.getCartItemsCount()).toBe(2);

    // Proceed to checkout
    await cartPage.proceedToCheckout();
    expect(await checkoutStepOnePage.isPageLoaded()).toBeTruthy();

    // Fill checkout information
    await checkoutStepOnePage.completeCheckoutStepOne('John', 'Doe', '12345');
    expect(await checkoutStepTwoPage.isPageLoaded()).toBeTruthy();

    // Verify items in overview
    expect(await checkoutStepTwoPage.getCartItemsCount()).toBe(2);
    const itemNames = await checkoutStepTwoPage.getItemNames();
    expect(itemNames).toContain('Sauce Labs Backpack');
    expect(itemNames).toContain('Sauce Labs Bike Light');

    // Complete purchase
    await checkoutStepTwoPage.finishCheckout();
    expect(await checkoutCompletePage.isPageLoaded()).toBeTruthy();

    // Verify success message
    expect(await checkoutCompletePage.getCompleteHeader()).toBe('Thank you for your order!');
    expect(await checkoutCompletePage.isSuccessImageVisible()).toBeTruthy();
  });

  test('Verify checkout form validation - missing first name', async ({ page }) => {
    // Login and add item
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addProductToCart('backpack');
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();

    // Try to continue without first name
    await checkoutStepOnePage.fillCheckoutInformation('', 'Doe', '12345');
    await checkoutStepOnePage.continue();

    // Verify error message
    expect(await checkoutStepOnePage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await checkoutStepOnePage.getErrorMessage();
    expect(errorMsg).toContain('First Name is required');
  });

  test('Verify checkout form validation - missing last name', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addProductToCart('backpack');
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();

    // Try to continue without last name
    await checkoutStepOnePage.fillCheckoutInformation('John', '', '12345');
    await checkoutStepOnePage.continue();

    expect(await checkoutStepOnePage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await checkoutStepOnePage.getErrorMessage();
    expect(errorMsg).toContain('Last Name is required');
  });

  test('Verify checkout form validation - missing postal code', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addProductToCart('backpack');
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();

    // Try to continue without postal code
    await checkoutStepOnePage.fillCheckoutInformation('John', 'Doe', '');
    await checkoutStepOnePage.continue();

    expect(await checkoutStepOnePage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await checkoutStepOnePage.getErrorMessage();
    expect(errorMsg).toContain('Postal Code is required');
  });

  test('Cancel checkout from step one and return to cart', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addProductToCart('backpack');
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();

    // Cancel checkout
    await checkoutStepOnePage.cancel();

    // Verify we're back on cart page
    expect(await cartPage.isPageLoaded()).toBeTruthy();
  });

  test('Cancel checkout from step two and return to products', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addProductToCart('backpack');
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.completeCheckoutStepOne('John', 'Doe', '12345');

    // Cancel from step two
    await checkoutStepTwoPage.cancel();

    // Verify we're back on products page
    expect(await productsPage.isPageLoaded()).toBeTruthy();
  });

  test('Add and remove items from cart', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Add multiple items
    await productsPage.addMultipleProducts(['backpack', 'bike-light', 'bolt-tshirt']);
    expect(await productsPage.getCartItemCount()).toBe('3');

    // Go to cart and remove one item
    await productsPage.goToCart();
    expect(await cartPage.getCartItemsCount()).toBe(3);
    
    await cartPage.removeItemFromCart(0);
    expect(await cartPage.getCartItemsCount()).toBe(2);
  });

  test('Verify logout functionality', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    expect(await productsPage.isPageLoaded()).toBeTruthy();

    // Logout
    await productsPage.logout();

    // Verify we're back on login page
    expect(page.url()).toBe('https://www.saucedemo.com/');
  });

  test('Verify invalid login credentials', async ({ page }) => {
    await loginPage.login('invalid_user', 'wrong_password');

    // Verify error message appears
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Username and password do not match');
  });

  test('Return to products from checkout complete page', async ({ page }) => {
    // Complete a full purchase
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addProductToCart('backpack');
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.completeCheckoutStepOne('John', 'Doe', '12345');
    await checkoutStepTwoPage.finishCheckout();

    // Return to products page
    await checkoutCompletePage.backToHome();
    expect(await productsPage.isPageLoaded()).toBeTruthy();
  });
});