class CartPage {
  constructor(page) {
    this.page = page;
    // Locators
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');
    this.removeButtons = page.locator('[data-test^="remove-"]');
  }

  async isPageLoaded() {
    await this.pageTitle.waitFor({ state: 'visible' });
    return await this.page.url() === 'https://www.saucedemo.com/cart.html';

   // await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

  }

  async getCartItemsCount() {
    return await this.cartItems.count();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async removeItemFromCart(index = 0) {
    const buttons = await this.removeButtons.all();
    if (buttons[index]) {
      await buttons[index].click();
    }
  }

  async getCartItemNames() {
    const items = await this.cartItems.all();
    const names = [];
    for (const item of items) {
      const name = await item.locator('.inventory_item_name').textContent();
      names.push(name);
    }
    return names;
  }
}

module.exports = CartPage;